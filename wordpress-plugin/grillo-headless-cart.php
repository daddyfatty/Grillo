<?php
/**
 * Plugin Name: Grillo Headless Cart Bridge
 * Description: Clears WooCommerce cart and adds items from the headless React frontend before checkout.
 * Version: 1.0
 * Author: Grillo Services
 */

if (!defined('ABSPATH')) exit;

add_action('wp_loaded', function () {
    if (!isset($_GET['grillo_clear_cart']) || $_GET['grillo_clear_cart'] !== '1') {
        return;
    }
    if (!function_exists('WC') || !WC()->cart) {
        return;
    }

    WC()->cart->empty_cart();

    if (isset($_GET['grillo_items']) && is_array($_GET['grillo_items'])) {
        foreach ($_GET['grillo_items'] as $item) {
            $product_id = isset($item['id']) ? absint($item['id']) : 0;
            $quantity = isset($item['qty']) ? absint($item['qty']) : 1;
            $variation_id = isset($item['vid']) ? absint($item['vid']) : 0;

            if ($product_id > 0) {
                WC()->cart->add_to_cart($product_id, $quantity, $variation_id);
            }
        }
    }
}, 1);
