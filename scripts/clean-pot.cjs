#!/usr/bin/env node
/**
 * Removes redundant translation references pointing into build/ from the generated POT file.
 *
 * build/ is committed in this repository, so WP-CLI scans it alongside src/ and
 * emits a duplicated `#: build/...` reference for every string. This script
 * drops those lines, keeping the src/ references.
 *
 * Usage: node scripts/clean-pot.cjs [path/to/file.pot]
 *
 * @return {void}
 */

const fs = require( 'fs' );
const path = require( 'path' );

const potPath =
	process.argv[ 2 ] ||
	path.join( __dirname, '..', 'languages', 'kpfu-doclist.pot' );

const lines = fs.readFileSync( potPath, 'utf8' ).split( '\n' );
const cleaned = lines.filter( ( line ) => ! /^#: build\//.test( line ) );

fs.writeFileSync( potPath, cleaned.join( '\n' ) );
// eslint-disable-next-line no-console
console.log( `Cleaned build/ references from ${ potPath }` );
