<?php
/**
 * Plugin Name: GeduShop Catalog
 * Description: A Bangla name and age groups on each product, for the headless storefront.
 * Version:     1.2.0
 * Author:      GeduShop
 * Requires PHP: 7.4
 * Requires Plugins: woocommerce
 *
 * A Bangla name and age groups on each product.
 *
 * The WooCommerce name stays English, so orders and invoices do not change. The
 * storefront reads these two fields from the Store API, and shows the English name
 * when the Bangla one is empty.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const GEDU_NAME_BN_META = '_gedu_name_bn';
const GEDU_AGES_META    = '_gedu_age_groups';

/**
 * Child-age slugs match src/lib/ages.ts on the storefront (they get /age/
 * hub pages). The last two are truthful non-child values for products with
 * no child age — parent-use tools and all-ages party items. They have no
 * hub page and no shop age-filter entry; the product feed maps parent-use
 * to Google age_group "adult" and omits age_group for all-ages rather
 * than inventing a child age.
 */
function gedu_catalog_age_groups() {
	return array(
		'0-6-months'  => '০-৬ মাস',
		'6-12-months' => '৬-১২ মাস',
		'1-3-years'   => '১-৩ বছর',
		'3-6-years'   => '৩-৬ বছর',
		'6-plus'      => '৬+ বছর',
		'parent-use'  => 'বাবা-মায়ের ব্যবহারের জন্য',
		'all-ages'    => 'সব বয়সের জন্য',
	);
}

function gedu_catalog_clean_ages( $ages ) {
	return array_values( array_intersect( array_keys( gedu_catalog_age_groups() ), (array) $ages ) );
}

add_action(
	'woocommerce_product_options_general_product_data',
	function () {
		global $post;
		echo '<div class="options_group">';
		woocommerce_wp_text_input(
			array(
				'id'          => GEDU_NAME_BN_META,
				'label'       => 'বাংলা নাম',
				'description' => 'Site-এর বাংলা page-এ এই নাম দেখাবে। ফাঁকা থাকলে ইংরেজি নাম দেখাবে।',
				'desc_tip'    => true,
			)
		);
		$saved = (array) get_post_meta( $post->ID, GEDU_AGES_META, true );
		echo '<p class="form-field"><label>বয়স</label>';
		foreach ( gedu_catalog_age_groups() as $slug => $label ) {
			printf(
				'<label style="float:none;width:auto;margin:0 12px 0 0;display:inline-block"><input type="checkbox" name="gedu_age_groups[]" value="%1$s" %2$s /> %3$s</label>',
				esc_attr( $slug ),
				checked( in_array( $slug, $saved, true ), true, false ),
				esc_html( $label )
			);
		}
		echo '</p></div>';
	}
);

add_action(
	'woocommerce_admin_process_product_object',
	function ( $product ) {
		// Nonce and capability are checked by WooCommerce before this hook runs.
		// phpcs:disable WordPress.Security.NonceVerification.Missing
		if ( isset( $_POST[ GEDU_NAME_BN_META ] ) ) {
			$product->update_meta_data( GEDU_NAME_BN_META, sanitize_text_field( wp_unslash( $_POST[ GEDU_NAME_BN_META ] ) ) );
		}
		$ages = isset( $_POST['gedu_age_groups'] ) ? array_map( 'sanitize_key', (array) wp_unslash( $_POST['gedu_age_groups'] ) ) : array();
		// phpcs:enable
		$product->update_meta_data( GEDU_AGES_META, gedu_catalog_clean_ages( $ages ) );
	}
);

add_action(
	'woocommerce_blocks_loaded',
	function () {
		if ( ! function_exists( 'woocommerce_store_api_register_endpoint_data' ) ) {
			return;
		}
		// Its own namespace: the combo plugin owns "gedushop", and a namespace holds one registration.
		woocommerce_store_api_register_endpoint_data(
			array(
				'endpoint'        => Automattic\WooCommerce\StoreApi\Schemas\V1\CartItemSchema::IDENTIFIER,
				'namespace'       => 'gedushop_catalog',
				'data_callback'   => function ( $cart_item ) {
					$product = isset( $cart_item['data'] ) && is_object( $cart_item['data'] ) ? $cart_item['data'] : null;
					if ( ! $product ) {
						return array( 'name_bn' => '' );
					}
					// A chosen variation keeps its name on the parent product.
					$id = $product->get_parent_id() ? $product->get_parent_id() : $product->get_id();
					return array( 'name_bn' => (string) get_post_meta( $id, GEDU_NAME_BN_META, true ) );
				},
				'schema_callback' => function () {
					return array(
						'name_bn' => array(
							'description' => 'Bangla product name.',
							'type'        => 'string',
							'readonly'    => true,
						),
					);
				},
				'schema_type'     => ARRAY_A,
			)
		);
		woocommerce_store_api_register_endpoint_data(
			array(
				'endpoint'        => Automattic\WooCommerce\StoreApi\Schemas\V1\ProductSchema::IDENTIFIER,
				'namespace'       => 'gedushop_catalog',
				'data_callback'   => function ( $product ) {
					return array(
						'name_bn' => (string) $product->get_meta( GEDU_NAME_BN_META ),
						'ages'    => gedu_catalog_clean_ages( $product->get_meta( GEDU_AGES_META ) ),
					);
				},
				'schema_callback' => function () {
					return array(
						'name_bn' => array(
							'description' => 'Bangla product name.',
							'type'        => 'string',
							'readonly'    => true,
						),
						'ages'    => array(
							'description' => 'Age group slugs.',
							'type'        => 'array',
							'items'       => array( 'type' => 'string' ),
							'readonly'    => true,
						),
					);
				},
				'schema_type'     => ARRAY_A,
			)
		);
	}
);

/** Fills empty fields from the reviewed list. Never overwrites a value already typed in. */
function gedu_catalog_import() {
	$path = __DIR__ . '/product-catalog-data.json';
	$rows = is_readable( $path ) ? json_decode( (string) file_get_contents( $path ), true ) : null;
	if ( ! is_array( $rows ) ) {
		return null;
	}
	$result = array(
		'updated' => 0,
		'kept'    => 0,
		'missing' => 0,
	);
	foreach ( $rows as $id => $row ) {
		$product = wc_get_product( (int) $id );
		if ( ! $product ) {
			++$result['missing'];
			continue;
		}
		$changed = false;
		if ( '' === (string) $product->get_meta( GEDU_NAME_BN_META ) && ! empty( $row['name_bn'] ) ) {
			$product->update_meta_data( GEDU_NAME_BN_META, sanitize_text_field( $row['name_bn'] ) );
			$changed = true;
		}
		if ( empty( $product->get_meta( GEDU_AGES_META ) ) && ! empty( $row['ages'] ) ) {
			$product->update_meta_data( GEDU_AGES_META, gedu_catalog_clean_ages( $row['ages'] ) );
			$changed = true;
		}
		if ( $changed ) {
			$product->save_meta_data();
			wc_delete_product_transients( $product->get_id() );
			++$result['updated'];
		} else {
			++$result['kept'];
		}
	}
	return $result;
}

add_action(
	'admin_menu',
	function () {
		add_submenu_page(
			'woocommerce',
			'GeduShop Bangla names',
			'GeduShop Bangla names',
			'manage_woocommerce',
			'gedushop-bangla-names',
			function () {
				$result = false;
				if ( isset( $_POST['gedu_catalog_import'] ) ) {
					check_admin_referer( 'gedu_catalog_import' );
					$result = gedu_catalog_import();
				}
				echo '<div class="wrap"><h1>GeduShop Bangla names</h1>';
				if ( null === $result ) {
					echo '<div class="notice notice-error"><p>তালিকার file পাওয়া যায়নি।</p></div>';
				} elseif ( $result ) {
					printf(
						'<div class="notice notice-success"><p>আপডেট হয়েছে: %d। আগে থেকেই ছিল: %d। পণ্য পাওয়া যায়নি: %d।</p></div>',
						(int) $result['updated'],
						(int) $result['kept'],
						(int) $result['missing']
					);
				}
				echo '<p>যাচাই করা তালিকা থেকে পণ্যের বাংলা নাম আর বয়স বসাবে। যেসব পণ্যে আগে থেকে লেখা আছে, সেগুলো বদলাবে না। ইংরেজি নাম, দাম আর order-এ হাত দেবে না। আবার চাপলেও ক্ষতি নেই।</p>';
				echo '<form method="post">';
				wp_nonce_field( 'gedu_catalog_import' );
				submit_button( 'তালিকা থেকে বসান', 'primary', 'gedu_catalog_import' );
				echo '</form></div>';
			}
		);
	}
);
