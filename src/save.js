/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @param {Object} props            Props passed to the save function.
 * @param {Object} props.attributes Block attributes.
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	const { documents, showFileSize } = attributes;

	const formatFileSize = ( size ) => {
		if ( ! size || ! showFileSize ) {
			return '';
		}
		return ` (${ size })`;
	};

	if ( documents.length === 0 ) {
		return null;
	}

	const blockProps = useBlockProps.save();

	return (
		<div { ...blockProps }>
			<div className="document-list">
				<ul className="documents">
					{ documents.map( ( doc ) => (
						<li key={ doc.id } className="document-item">
							<div className="document-info">
								<a
									href={ doc.url }
									className="document-link"
									target="_blank"
									rel="noopener noreferrer"
									download={ doc.filename }
								>
									<span className="document-title">
										{ doc.title }
										{ formatFileSize( doc.filesize ) }
									</span>
								</a>
								<span className="document-filename">
									{ doc.filename }
								</span>
							</div>
						</li>
					) ) }
				</ul>
			</div>
		</div>
	);
}
