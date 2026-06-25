
/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { PanelBody, Button, ToggleControl, Notice } from '@wordpress/components';
import { upload } from '@wordpress/icons';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const { documents, showFileSize } = attributes;

	const onSelectDocuments = (media) => {
		const newDocuments = media.map(file => ({
			id: file.id,
			title: file.title || file.filename,
			url: file.url,
			filename: file.filename,
			filesize: file.filesizeHumanReadable || ''
		}));
		setAttributes({ documents: [...documents, ...newDocuments] });
	};

	const removeDocument = (indexToRemove) => {
		const updatedDocuments = documents.filter((_, index) => index !== indexToRemove);
		setAttributes({ documents: updatedDocuments });
	};

	const formatFileSize = (size) => {
		if (!size || !showFileSize) return '';
		return ` (${size})`;
	};

	const blockProps = useBlockProps();

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('Document Settings', 'document-upload-list-block-wp')} initialOpen={true}>
					<ToggleControl
						label={__('Show File Size', 'document-upload-list-block-wp')}
						checked={showFileSize}
						onChange={(value) => setAttributes({ showFileSize: value })}
						help={__('Display file sizes next to document names.', 'document-upload-list-block-wp')}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...blockProps}>
				<div className="document-upload-controls">
					<MediaUploadCheck>
						<MediaUpload
							onSelect={onSelectDocuments}
							allowedTypes={['application', 'text']}
							multiple={true}
							render={({ open }) => (
								<Button
									onClick={open}
									icon={upload}
									variant="primary"
									className="upload-button"
								>
									{__('Upload Documents', 'document-upload-list-block-wp')}
								</Button>
							)}
						/>
					</MediaUploadCheck>
				</div>

				{documents.length === 0 && (
					<Notice status="info" isDismissible={false}>
						{__('Click "Upload Documents" to add files to your list.', 'document-upload-list-block-wp')}
					</Notice>
				)}

				{documents.length > 0 && (
					<div className="document-list">
						<h4>{__('Uploaded Documents', 'document-upload-list-block-wp')}</h4>
						<ul className="documents">
							{documents.map((doc, index) => (
								<li key={doc.id} className="document-item">
									<div className="document-info">
										<span className="document-title">
											{doc.title}{formatFileSize(doc.filesize)}
										</span>
										<span className="document-filename">
											{doc.filename}
										</span>
									</div>
									<div className="document-actions">
										<Button
											variant="link"
											isDestructive
											onClick={() => removeDocument(index)}
											className="remove-button"
										>
											{__('Remove', 'document-upload-list-block-wp')}
										</Button>
									</div>
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</>
	);
}
