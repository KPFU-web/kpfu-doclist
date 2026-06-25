<?php
/**
 * Plugin Name:       Document Upload List
 * Description:       A WordPress block for uploading and displaying documents in a clean, organized list format.
 * Version:           0.1.0
 * Requires at least: 6.1
 * Requires PHP:      7.0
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
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
function kpfu_doc_uploadlist_block_init() {
	register_block_type( __DIR__ . '/build/' );
}
add_action( 'init', 'kpfu_doc_uploadlist_block_init' );
