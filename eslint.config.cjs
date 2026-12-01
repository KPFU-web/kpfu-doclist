/**
 * ESLint flat config for this plugin.
 *
 * Extends the default `@wordpress/scripts` config and excludes
 * directories that are not part of the plugin source.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/
 */
const wpScriptsConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	{
		ignores: [ '.agents/**' ],
	},
	...wpScriptsConfig,
	{
		// Pin the React version for linting (React is provided by WordPress core).
		settings: {
			react: {
				version: '18.3',
			},
		},
	},
];
