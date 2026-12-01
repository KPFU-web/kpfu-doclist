<?php
/**
 * Plugin Name:       Document Upload List
 * Description:       A WordPress block for uploading and displaying documents in a clean, organized list format.
 * Version:           0.3.0
 * Requires at least: 6.8
 * Requires PHP:      7.2.24
 * Author:            Sergey Mochalov
 * Author URI:        https://sg43.ru
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       kpfu-doclist
 *
 * @package KpfuDocUploadlist
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Loads the plugin's translated strings.
 *
 * Required so the textdomain in `block.json` resolves for the block title,
 * description and keywords, and so the editor script translations are found.
 *
 * @return void
 */
function kpfu_doc_uploadlist_load_textdomain() {
	load_plugin_textdomain(
		'kpfu-doclist',
		false,
		dirname( plugin_basename( __FILE__ ) ) . '/languages'
	);
}
add_action( 'plugins_loaded', 'kpfu_doc_uploadlist_load_textdomain' );

/**
 * Registers the block(s) metadata from the `blocks-manifest.php` and registers the block type(s)
 * based on the registered block metadata. Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
 */
function kpfu_doc_uploadlist_block_init() {
	// The manifest keys are folder names relative to the collection base path,
	// so the base path is the plugin root (the single block lives in /build).
	wp_register_block_types_from_metadata_collection( __DIR__, __DIR__ . '/build/blocks-manifest.php' );
}
add_action( 'init', 'kpfu_doc_uploadlist_block_init' );
