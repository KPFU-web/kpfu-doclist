
=== Document Upload List ===

Contributors:      Sergey Mochalov
Tags:              block, documents, upload, files, list
Tested up to:      7.1
Stable tag:        0.3.0
License:           GPLv2 or later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

A WordPress block for uploading and displaying documents in a clean, organized list format.

== Description ==

The Document Upload List block allows you to easily upload multiple documents and display them in a professional list format on your WordPress site. Perfect for sharing resources, downloadable files, or important documents with your visitors.

Key features:
* Upload multiple documents at once
* Displays documents in a clean, organized list
* Shows file names, sizes, and download links
* Supports common document formats (PDF, DOC, DOCX, TXT, etc.)
* Responsive design that works on all devices
* Easy to use interface in the block editor

The block automatically handles file uploads through WordPress's built-in media library and provides a user-friendly way to manage and display your document collections.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/document-upload-list` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress
3. Add the "Document Upload List" block to any post or page through the block editor
4. Upload your documents and customize the display as needed

== Frequently Asked Questions ==

= What file types are supported? =

The block supports all file types that are allowed by your WordPress installation's media settings. Common document formats include PDF, DOC, DOCX, TXT, RTF, and more.

= Can I upload multiple files at once? =

Yes! The block allows you to select and upload multiple documents simultaneously through WordPress's media library.

= Is there a file size limit? =

File size limits are determined by your WordPress and server settings. Check with your hosting provider for specific limits.

= Can visitors download the documents? =

Yes, the block displays download links for each document, allowing visitors to easily access and download the files.

== Screenshots ==

1. The Document Upload List block in the editor showing uploaded documents
2. Frontend display of the document list with download links
3. Upload interface for adding new documents

== Changelog ==

= 0.3.0 =
* Added Russian (ru_RU) and English (en_US) translations
* Loads the plugin text domain so block title, description and keywords are translated in the block editor
* Regenerated the .pot template with WP-CLI `i18n make-pot`

= 0.2.0 =
* Modernized block registration (blocks manifest, WordPress 6.8+ efficient registration APIs)
* Updated build tooling to @wordpress/scripts 37
* Removed unused front-end view script
* Requires WordPress 6.8+ and PHP 7.2.24+
* Tested up to WordPress 7.1

= 0.1.0 =
* Initial release
* Document upload functionality
* List display with download links
* Responsive design
* WordPress 6.8 compatibility

== Additional Features ==

The Document Upload List block integrates seamlessly with WordPress's media library, ensuring your documents are properly managed and accessible. The clean, professional design makes it perfect for business websites, educational resources, or any site that needs to share downloadable content with visitors.
