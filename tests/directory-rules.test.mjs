// NIVEL: 1 — reads the theme's files, starts nothing.
/**
 * What the WordPress.org review of 09-12-2026 (ticket 301412) rejected and
 * Theme Check does not see:
 * - no plugin block in templates, parts or patterns;
 * - readme.txt carries a Stable tag equal to the Version of style.css;
 * - functions, constants, hooks and handles carry the theme's prefix.
 * Against 2.0.1 all three fail.
 *
 * How to maintain: whoever receives a new objection from a reviewer that can be
 * read in the files adds it here. Borderline case: core/navigation-overlay-close
 * was reported as a plugin block and is not; blocks without a namespace are
 * core's. CSS classes are NOT checked: the prefix rule does not cover them and
 * the children use them.
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve( path.dirname( fileURLToPath( import.meta.url ) ), '..' );
const read = ( file ) => fs.readFileSync( path.join( root, file ), 'utf8' );
const list = ( dir ) => fs.readdirSync( path.join( root, dir ) ).map( ( file ) => `${ dir }/${ file }` );

const markup = [ 'templates', 'parts', 'patterns' ].flatMap( list );
assert.ok( markup.length > 10, 'templates, parts and patterns were not found' );
for ( const file of markup ) {
	const foreign = [ ...read( file ).matchAll( /<!-- wp:([a-z0-9-]+\/[a-z0-9-]+)/g ) ].map( ( m ) => m[ 1 ] ).filter( ( name ) => ! name.startsWith( 'core/' ) );
	assert.deepEqual( foreign, [], `${ file } uses blocks that are not core: ${ foreign }` );
}

const version = read( 'style.css' ).match( /^Version: (.+)$/m )[ 1 ].trim();
const stable = read( 'readme.txt' ).match( /^Stable tag: (.+)$/m )?.[ 1 ].trim();
assert.equal( stable, version, 'Stable tag in readme.txt is not the Version of style.css' );

for ( const file of [ 'functions.php', ...list( 'inc' ) ] ) {
	const php = read( file );
	const names = [
		...[ ...php.matchAll( /^(?:function &?|const )(\w+)/gm ) ].map( ( m ) => m[ 1 ] ),
		...[ ...php.matchAll( /(?:apply_filters|do_action)\(\s*'([^']+)'/g ) ].map( ( m ) => m[ 1 ] ),
		...[ ...php.matchAll( /(?:wp_enqueue_style|wp_register_style|wp_enqueue_script|wp_register_script|wp_add_inline_style)\(\s*'([^']+)'/g ) ].map( ( m ) => m[ 1 ] ),
		...[ ...php.matchAll( /'handle'\s*=>\s*'([^']+)'/g ) ].map( ( m ) => m[ 1 ] ),
	];
	for ( const name of names ) {
		assert.match( name, /^estrategiaweb[_-]base[_-]/i, `${ file }: "${ name }" does not carry the theme's prefix` );
	}
}
console.log( '✓ directory-rules' );
