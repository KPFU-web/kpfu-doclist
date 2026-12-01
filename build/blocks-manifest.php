<?php
// This file is generated. Do not modify it manually.
return array(
	'build' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'kpfu/doc-uploadlist',
		'version' => '0.3.0',
		'title' => 'Document Upload List',
		'category' => 'media',
		'icon' => 'media-document',
		'description' => 'Upload and display documents in a clean, organized list format with download links.',
		'keywords' => array(
			'documents',
			'upload',
			'download',
			'files'
		),
		'example' => array(
			'attributes' => array(
				'documents' => array(
					array(
						'id' => 1,
						'title' => 'Sample Document.pdf',
						'url' => '#',
						'filename' => 'sample-document.pdf',
						'filesize' => '245 KB'
					),
					array(
						'id' => 2,
						'title' => 'User Guide.docx',
						'url' => '#',
						'filename' => 'user-guide.docx',
						'filesize' => '1.2 MB'
					)
				)
			)
		),
		'attributes' => array(
			'documents' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object',
					'properties' => array(
						'id' => array(
							'type' => 'number'
						),
						'title' => array(
							'type' => 'string'
						),
						'url' => array(
							'type' => 'string'
						),
						'filename' => array(
							'type' => 'string'
						),
						'filesize' => array(
							'type' => 'string'
						)
					)
				)
			),
			'showFileSize' => array(
				'type' => 'boolean',
				'default' => true
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'textdomain' => 'kpfu-doclist',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
