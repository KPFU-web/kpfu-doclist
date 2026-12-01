#!/usr/bin/env node
/**
 * Builds JED 1.x JSON catalogs for the block editor script from the .po files
 * in languages/.
 *
 * WordPress loads a script's JS translations from a JSON file named
 * `<textdomain>-<locale>-<script-handle>.json` (or the md5 of the script's
 * relative path) in the plugin's languages directory. Core does not convert
 * .mo files to this format, so the catalogs must be shipped with the plugin.
 *
 * Only strings referenced from src/*.js are included; block.json and plugin
 * header strings are translated on the PHP side via the .mo files.
 *
 * Usage: node scripts/build-script-translations.cjs
 *
 * @return {void}
 */

const fs = require( 'fs' );
const path = require( 'path' );

const LANGUAGES_DIR = path.join( __dirname, '..', 'languages' );
const TEXTDOMAIN = 'kpfu-doclist';
const SCRIPT_HANDLE = 'kpfu-doc-uploadlist-editor-script';

/**
 * Unescapes a quoted .po string value.
 *
 * @param {string} value Escaped value.
 * @return {string} Unescaped value.
 */
function unescape( value ) {
	return value.replace( /\\(n|t|"|\\)/g, ( match, escape ) => {
		const map = { n: '\n', t: '\t', '"': '"', '\\': '\\' };
		return map[ escape ];
	} );
}

/**
 * Parses a .po file into an array of entries with their references.
 *
 * @param {string} content PO file content.
 * @return {Array<{ msgctxt: string, msgid: string, msgstr: string, refs: string[] }>} Entries.
 */
function parsePo( content ) {
	const entries = [];
	let current = { msgctxt: '', msgid: '', msgstr: '', refs: [] };
	let target = null;

	const append = ( key, value ) => {
		if ( 'msgctxt' === key ) {
			current.msgctxt += value;
		} else if ( 'msgid' === key ) {
			current.msgid += value;
		} else {
			current.msgstr += value;
		}
	};

	for ( const rawLine of content.split( /\r?\n/ ) ) {
		const line = rawLine.trimEnd();

		if ( line.startsWith( '#:' ) ) {
			current.refs.push( line.slice( 2 ).trim() );
			continue;
		}
		if ( line.startsWith( '#' ) ) {
			continue;
		}
		if ( '' === line.trim() ) {
			if ( current.msgid !== '' || current.msgstr !== '' ) {
				entries.push( current );
			}
			current = { msgctxt: '', msgid: '', msgstr: '', refs: [] };
			target = null;
			continue;
		}

		const header = line.match(
			/^(msgctxt|msgid|msgstr)(?:\[\d+\])?\s+"((?:[^"\\]|\\.)*)"\s*$/
		);
		if ( header ) {
			target = header[ 1 ];
			append( target, unescape( header[ 2 ] ) );
			continue;
		}

		const continuation = line.match( /^"((?:[^"\\]|\\.)*)"\s*$/ );
		if ( continuation && target ) {
			append( target, unescape( continuation[ 1 ] ) );
		}
	}

	if ( current.msgid !== '' || current.msgstr !== '' ) {
		entries.push( current );
	}

	return entries;
}

/**
 * Builds a JED 1.x locale_data object from PO entries.
 *
 * @param {string}                                                    locale  Locale code, e.g. ru_RU.
 * @param {string}                                                    header  The PO header msgstr.
 * @param {string[]}                                                  jsIds   JS string msgids to include.
 * @param {Array<{ msgctxt: string, msgid: string, msgstr: string }>} entries All PO entries.
 * @return {Object} The locale_data object.
 */
function buildLocaleData( locale, header, jsIds, entries ) {
	const headerData = {};
	for ( const raw of header.split( '\n' ) ) {
		const match = raw.match( /^([\w-]+):\s*(.*)$/ );
		if ( match ) {
			headerData[ match[ 1 ].toLowerCase() ] = match[ 2 ];
		}
	}

	const data = {
		'': {
			domain: 'messages',
			lang: locale,
			language: headerData.language || locale,
			'plural-forms':
				headerData[ 'plural-forms' ] || 'nplurals=1; plural=0',
		},
	};

	for ( const entry of entries ) {
		if (
			! jsIds.includes( entry.msgid ) ||
			'' === entry.msgstr ||
			entry.msgstr === entry.msgid
		) {
			continue;
		}
		const key = entry.msgctxt
			? `${ entry.msgctxt }\u0004${ entry.msgid }`
			: entry.msgid;
		data[ key ] = [ entry.msgstr ];
	}

	return data;
}

const poFiles = fs
	.readdirSync( LANGUAGES_DIR )
	.filter( ( file ) =>
		/^kpfu-doclist-[a-z]+(?:_[A-Z]{2})?\.po$/.test( file )
	);

if ( poFiles.length === 0 ) {
	// eslint-disable-next-line no-console
	console.log( 'No .po files found in languages/. Nothing to do.' );
	process.exit( 0 );
}

for ( const poFile of poFiles ) {
	const locale = poFile
		.replace( `${ TEXTDOMAIN }-`, '' )
		.replace( '.po', '' );
	const content = fs.readFileSync(
		path.join( LANGUAGES_DIR, poFile ),
		'utf8'
	);
	const entries = parsePo( content );
	const header =
		entries.find( ( entry ) => '' === entry.msgid )?.msgstr ?? '';

	const jsEntries = entries.filter( ( entry ) =>
		entry.refs.some( ( ref ) => /^src\/.*\.js:\d+$/.test( ref ) )
	);
	const jsIds = [ ...new Set( jsEntries.map( ( e ) => e.msgid ) ) ];
	const translated = jsEntries.filter(
		( entry ) => '' !== entry.msgstr && entry.msgstr !== entry.msgid
	);

	if ( translated.length === 0 ) {
		// eslint-disable-next-line no-console
		console.log( `Skipped ${ poFile } (no translated JS strings)` );
		continue;
	}

	const localeData = buildLocaleData( locale, header, jsIds, entries );
	const json = JSON.stringify( { locale_data: { messages: localeData } } );

	const outName = `kpfu-doclist-${ locale }-${ SCRIPT_HANDLE }.json`;
	fs.writeFileSync( path.join( LANGUAGES_DIR, outName ), json );
	// eslint-disable-next-line no-console
	console.log( `Wrote ${ outName } (${ translated.length } strings)` );
}
