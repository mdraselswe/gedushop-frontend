<?php
/**
 * Plugin Name: GeduShop Rewards
 * Description: Issues single-use WooCommerce coupons for the scratch card on /play. Off until enabled below.
 * Version: 1.0.0
 * Requires Plugins: woocommerce
 *
 * To turn it on, add to wp-config.php: define('GEDUSHOP_REWARDS_ENABLED', true);
 */

defined('ABSPATH') || exit;

const GEDUSHOP_REWARD_AMOUNT = '50';      // Taka off.
const GEDUSHOP_REWARD_MIN_SPEND = '500';  // Smallest cart the coupon applies to.
const GEDUSHOP_REWARD_DAYS = 7;           // Days until the coupon expires.
const GEDUSHOP_REWARD_DAILY_CAP = 50;     // Most coupons issued site-wide per day.

function gedushop_rewards_enabled(): bool {
    return defined('GEDUSHOP_REWARDS_ENABLED') && GEDUSHOP_REWARDS_ENABLED && class_exists('WC_Coupon');
}

/** The visitor's address. The Pages proxy and Cloudflare set the first; REMOTE_ADDR is the fallback. */
function gedushop_rewards_ip(): string {
    foreach (['HTTP_CF_CONNECTING_IP', 'REMOTE_ADDR'] as $key) {
        $ip = isset($_SERVER[$key]) ? filter_var(wp_unslash($_SERVER[$key]), FILTER_VALIDATE_IP) : false;
        if ($ip) {
            return $ip;
        }
    }
    return 'unknown';
}

function gedushop_rewards_claim() {
    if (!gedushop_rewards_enabled()) {
        return new WP_Error('rewards_off', 'Rewards are off.', ['status' => 404]);
    }

    $visitor_key = 'gedu_reward_' . md5(gedushop_rewards_ip());
    if (get_transient($visitor_key)) {
        return new WP_Error('reward_taken', 'Already claimed today.', ['status' => 429]);
    }

    $cap_key = 'gedu_reward_count_' . gmdate('Ymd');
    $issued = (int) get_transient($cap_key);
    if ($issued >= GEDUSHOP_REWARD_DAILY_CAP) {
        return new WP_Error('reward_cap', 'No cards left today.', ['status' => 429]);
    }

    $code = 'GEDU-' . strtoupper(wp_generate_password(6, false, false));
    $coupon = new WC_Coupon();
    $coupon->set_code($code);
    $coupon->set_discount_type('fixed_cart');
    $coupon->set_amount(GEDUSHOP_REWARD_AMOUNT);
    $coupon->set_minimum_amount(GEDUSHOP_REWARD_MIN_SPEND);
    $coupon->set_usage_limit(1);
    $coupon->set_usage_limit_per_user(1);
    $coupon->set_individual_use(true);
    $coupon->set_date_expires(time() + GEDUSHOP_REWARD_DAYS * DAY_IN_SECONDS);
    $coupon->set_description('Scratch card on /play');
    $coupon->save();

    set_transient($visitor_key, 1, DAY_IN_SECONDS);
    set_transient($cap_key, $issued + 1, DAY_IN_SECONDS);

    return rest_ensure_response(['code' => $code]);
}

add_action('rest_api_init', function () {
    register_rest_route('gedushop/v1', '/reward/status', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => fn() => rest_ensure_response(['enabled' => gedushop_rewards_enabled()]),
    ]);
    register_rest_route('gedushop/v1', '/reward/claim', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => 'gedushop_rewards_claim',
    ]);
});
