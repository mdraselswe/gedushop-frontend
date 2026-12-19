<?php
/**
 * Plugin Name: GeduShop Rebuild Dispatch
 * Description: When a product changes, asks GitHub Actions to rebuild the static storefront (repository_dispatch type "rebuild"), debounced to at most one dispatch per 5 minutes.
 * Version:     1.0.0
 * Author:      GeduShop
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Why this exists: the storefront is a static export. Product pages, the
 * sitemap and the product feed are generated at build time, so a price or
 * stock change in WooCommerce only reaches shoppers and crawlers at the next
 * build. The deploy workflow already rebuilds every 3 hours and accepts a
 * repository_dispatch; this plugin is the sender that makes it minutes
 * instead of hours. WooCommerce's own webhooks cannot set the Authorization
 * header GitHub's dispatch API needs, hence a tiny plugin instead.
 *
 * Token: define GEDUSHOP_GITHUB_DISPATCH_TOKEN in wp-config.php (preferred)
 * or paste it under Settings -> GeduShop Rebuild. It is a fine-grained PAT
 * with Contents: write on the storefront repo only. Never commit it.
 */

const GEDUSHOP_REBUILD_HOOK    = 'gedushop_rebuild_dispatch_send';
const GEDUSHOP_REBUILD_OPTION  = 'gedushop_rebuild_dispatch';
const GEDUSHOP_REBUILD_DEBOUNCE = 5 * MINUTE_IN_SECONDS;

/** Queue a dispatch 5 minutes out; further changes while one is pending ride along. */
function gedushop_rebuild_queue() {
	$settings = get_option( GEDUSHOP_REBUILD_OPTION, array() );
	if ( empty( $settings['enabled'] ) ) {
		return;
	}
	if ( ! wp_next_scheduled( GEDUSHOP_REBUILD_HOOK ) ) {
		wp_schedule_single_event( time() + GEDUSHOP_REBUILD_DEBOUNCE, GEDUSHOP_REBUILD_HOOK );
	}
}

add_action(
	'save_post_product',
	function ( $post_id, $post ) {
		// Autosaves and revisions are not catalogue changes.
		if ( wp_is_post_autosave( $post_id ) || wp_is_post_revision( $post_id ) ) {
			return;
		}
		if ( 'publish' === $post->post_status || 'trash' === $post->post_status ) {
			gedushop_rebuild_queue();
		}
	},
	10,
	2
);
add_action( 'deleted_post', function ( $post_id, $post ) {
	if ( $post && 'product' === $post->post_type ) {
		gedushop_rebuild_queue();
	}
}, 10, 2 );
// Stock moves without a post save (orders, manual stock edits).
add_action( 'woocommerce_product_set_stock', 'gedushop_rebuild_queue' );
add_action( 'woocommerce_variation_set_stock', 'gedushop_rebuild_queue' );

/** Send the dispatch. Failures only log — a rebuild hiccup must never break wp-admin or checkout. */
add_action(
	GEDUSHOP_REBUILD_HOOK,
	function () {
		$settings = get_option( GEDUSHOP_REBUILD_OPTION, array() );
		$token    = defined( 'GEDUSHOP_GITHUB_DISPATCH_TOKEN' )
			? GEDUSHOP_GITHUB_DISPATCH_TOKEN
			: ( $settings['token'] ?? '' );
		$repo     = $settings['repo'] ?? 'mdraselswe/gedushop-frontend';

		if ( ! $token || ! preg_match( '#^[\w.-]+/[\w.-]+$#', $repo ) ) {
			error_log( 'GeduShop Rebuild Dispatch: token or repo not configured, skipping.' );
			return;
		}

		$response = wp_remote_post(
			"https://api.github.com/repos/{$repo}/dispatches",
			array(
				'timeout' => 15,
				'headers' => array(
					'Authorization'        => 'Bearer ' . $token,
					'Accept'               => 'application/vnd.github+json',
					'X-GitHub-Api-Version' => '2022-11-28',
					'User-Agent'           => 'GeduShop-Rebuild-Dispatch/1.0',
					'Content-Type'         => 'application/json',
				),
				'body'    => wp_json_encode( array( 'event_type' => 'rebuild' ) ),
			)
		);

		if ( is_wp_error( $response ) ) {
			error_log( 'GeduShop Rebuild Dispatch: ' . $response->get_error_message() );
			return;
		}
		$code = wp_remote_retrieve_response_code( $response );
		if ( 204 !== $code ) {
			error_log( "GeduShop Rebuild Dispatch: GitHub answered {$code}." );
		}
	}
);

/** Settings page: enable switch, repo, token (only needed without the wp-config constant). */
add_action(
	'admin_menu',
	function () {
		add_options_page(
			'GeduShop Rebuild',
			'GeduShop Rebuild',
			'manage_options',
			'gedushop-rebuild-dispatch',
			function () {
				if ( ! current_user_can( 'manage_options' ) ) {
					return;
				}
				$settings = get_option( GEDUSHOP_REBUILD_OPTION, array() );
				$has_const = defined( 'GEDUSHOP_GITHUB_DISPATCH_TOKEN' );
				?>
				<div class="wrap">
					<h1>GeduShop Rebuild Dispatch</h1>
					<p>Product changes trigger a storefront rebuild on GitHub Actions
					(debounced: at most one dispatch per 5 minutes).</p>
					<form method="post" action="options.php">
						<?php settings_fields( 'gedushop_rebuild_dispatch' ); ?>
						<table class="form-table">
							<tr>
								<th scope="row">Enabled</th>
								<td><label><input type="checkbox" name="<?php echo esc_attr( GEDUSHOP_REBUILD_OPTION ); ?>[enabled]" value="1"
									<?php checked( ! empty( $settings['enabled'] ) ); ?> /> Rebuild on product change</label></td>
							</tr>
							<tr>
								<th scope="row"><label for="gsrd-repo">GitHub repo</label></th>
								<td><input id="gsrd-repo" class="regular-text" type="text"
									name="<?php echo esc_attr( GEDUSHOP_REBUILD_OPTION ); ?>[repo]"
									value="<?php echo esc_attr( $settings['repo'] ?? 'mdraselswe/gedushop-frontend' ); ?>" /></td>
							</tr>
							<tr>
								<th scope="row"><label for="gsrd-token">GitHub token</label></th>
								<td>
									<?php if ( $has_const ) : ?>
										<p>Using <code>GEDUSHOP_GITHUB_DISPATCH_TOKEN</code> from wp-config.php.</p>
									<?php else : ?>
										<input id="gsrd-token" class="regular-text" type="password" autocomplete="off"
											name="<?php echo esc_attr( GEDUSHOP_REBUILD_OPTION ); ?>[token]"
											value="<?php echo esc_attr( $settings['token'] ?? '' ); ?>" />
										<p class="description">Fine-grained PAT, Contents: write, storefront repo only.
										Prefer the wp-config.php constant; see the plugin README.</p>
									<?php endif; ?>
								</td>
							</tr>
						</table>
						<?php submit_button(); ?>
					</form>
				</div>
				<?php
			}
		);
	}
);

add_action(
	'admin_init',
	function () {
		register_setting(
			'gedushop_rebuild_dispatch',
			GEDUSHOP_REBUILD_OPTION,
			array(
				'type'              => 'array',
				'sanitize_callback' => function ( $input ) {
					$old = get_option( GEDUSHOP_REBUILD_OPTION, array() );
					return array(
						'enabled' => ! empty( $input['enabled'] ),
						'repo'    => sanitize_text_field( $input['repo'] ?? 'mdraselswe/gedushop-frontend' ),
						// An empty password field means "keep the saved token",
						// not "erase it" — the field never echoes a usable value
						// back to anyone who cannot already manage options.
						'token'   => ! empty( $input['token'] ) ? sanitize_text_field( $input['token'] ) : ( $old['token'] ?? '' ),
					);
				},
			)
		);
	}
);
