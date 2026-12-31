// NIVEL: 3 — browser. NEEDS A BROWSER BECAUSE: what is tested is where text, links and icons end up on screen once core's layout CSS, the theme's and the viewport width have all applied; without layout there is nothing to measure.
/**
 * Below 600 px the footer is centred, the parent's and a child's (issue #6,
 * style.css):
 * 1. at 390 px, on /prueba-modulos/ (the parent's footer) and /prueba-pie/
 *    (the test child swaps in a footer with columns, groups, menus, a list,
 *    social icons and a button), every text, link and icon is centred, the
 *    blocks of rows, grids and columns do not share a line, and nothing
 *    overflows;
 * 2. at 599 px it is centred; at 600 and 1280 px it is as before;
 * 3. a child changes it with a normal rule, without !important.
 *
 * Seen failing on 31-12-2026 without the CSS: on /prueba-modulos/ at 390 px
 * the site title was on the left.
 *
 * How to maintain: a new block in the test footer
 * (tests/fixtures/estrategia-web-hijo-prueba/functions.php) is measured by
 * itself. The trap: a paragraph's box is full width whether its text is
 * centred or not, so what is measured is the text, with a Range.
 */
import { withBrowser, run, assert, BASE_URL, PAGE } from './browser.mjs';

const OWN = `${ BASE_URL }/prueba-pie/`;
const FOOTER = '.wp-site-blocks > footer.wp-block-template-part';

/**
 * Off-centre texts and icons, rows whose blocks share a line, and elements past
 * the viewport. A menu's links and the social icons are measured as one line.
 */
const measure = ( page ) =>
	page.evaluate( ( selector ) => {
		const footer = document.querySelector( selector );
		const bad = [];
		const boxes = new Map();
		const add = ( host, rect ) => {
			if ( rect.width ) {
				boxes.set( host, [ ...( boxes.get( host ) || [] ), rect ] );
			}
		};
		const lineHost = ( el ) =>
			el.closest( '.wp-block-navigation:not(.is-vertical), .wp-block-social-links, .wp-block-buttons' ) ||
			el.closest( 'p, li, h1, h2, h3, h4, div, figure' );
		const walker = document.createTreeWalker( footer, NodeFilter.SHOW_TEXT );
		let texts = 0;
		for ( let node = walker.nextNode(); node; node = walker.nextNode() ) {
			const el = node.parentElement;
			if ( ! node.textContent.trim() || el.closest( '.screen-reader-text, .estrategia-web-whatsapp, .wp-block-social-links, button' ) ) {
				continue;
			}
			const range = document.createRange();
			range.selectNodeContents( node );
			for ( const rect of range.getClientRects() ) {
				add( lineHost( el ), rect );
				texts++;
			}
		}
		for ( const el of footer.querySelectorAll( '.wp-block-social-link, .wp-block-button__link, img' ) ) {
			add( el.closest( '.wp-block-social-links, .wp-block-buttons, figure, div' ), el.getBoundingClientRect() );
		}
		for ( const [ host, rects ] of boxes ) {
			// The container: the block around the line, or the line itself if it is as wide as it.
			const box = host.matches( 'li' ) ? host.parentElement : host;
			let outer = box.parentElement.getBoundingClientRect();
			const own = box.getBoundingClientRect();
			if ( own.width >= Math.max( ...rects.map( ( r ) => r.width ) ) + 1 ) {
				outer = own;
			}
			const left = Math.min( ...rects.map( ( r ) => r.left ) ) - outer.left;
			const right = outer.right - Math.max( ...rects.map( ( r ) => r.right ) );
			// A list's bullet sits inside, before the text: half of it is allowed.
			const slack = host.matches( '.wp-block-list > li' ) ? 24 : 2;
			// And the block it sits in is itself centred in the footer.
			const off = ( own.left + own.right - document.documentElement.clientWidth ) / 2;
			if ( Math.abs( left - right ) > slack || Math.abs( off ) > 2 ) {
				bad.push( `${ host.textContent.trim().slice( 0, 40 ) || host.className }: ${ Math.round( left ) } | ${ Math.round( right ) }, block off by ${ Math.round( off ) }` );
			}
		}
		const shared = [];
		for ( const row of footer.querySelectorAll( '.wp-block-group.is-layout-flex, .wp-block-group.is-layout-grid, .wp-block-columns' ) ) {
			const rects = [ ...row.children ].map( ( c ) => c.getBoundingClientRect() ).filter( ( r ) => r.height );
			if ( rects.some( ( r, i ) => i && r.top < rects[ i - 1 ].bottom - 1 ) ) {
				shared.push( row.textContent.trim().slice( 0, 40 ) );
			}
		}
		const width = document.documentElement.clientWidth;
		const out = [ ...footer.querySelectorAll( '*' ) ]
			.filter( ( el ) => ! el.closest( '.screen-reader-text, .estrategia-web-whatsapp' ) )
			.filter( ( el ) => {
				const r = el.getBoundingClientRect();
				return r.width && ( r.left < -1 || r.right > width + 1 );
			} )
			.map( ( el ) => el.className || el.tagName );
		const tallest = Math.max( 0, ...[ ...footer.querySelectorAll( '.wp-block-column' ) ].map( ( c ) => c.getBoundingClientRect().height ) );
		return { texts, bad, shared, out, tallest, scroll: document.documentElement.scrollWidth - width };
	}, FOOTER );

/** The parent footer's row and where the site name starts inside it. */
const parentRow = ( page ) =>
	page.evaluate( ( selector ) => {
		const title = document.querySelector( `${ selector } .wp-block-site-title` );
		const row = title.parentElement;
		return {
			direction: getComputedStyle( row ).flexDirection,
			left: title.getBoundingClientRect().left - row.getBoundingClientRect().left,
			align: getComputedStyle( document.querySelector( selector ) ).textAlign,
		};
	}, FOOTER );

run( () =>
	withBrowser( async ( { newPage } ) => {
		for ( const url of [ PAGE, OWN ] ) {
			const page = await newPage( { viewport: { width: 390, height: 844 } } );
			for ( const width of [ 390, 599 ] ) {
				await page.setViewportSize( { width, height: 844 } );
				await page.goto( url, { waitUntil: 'load' } );
				const found = await measure( page );
				const where = `${ url } at ${ width } px`;
				assert.ok( found.texts > 0, `${ where }: no footer text to measure` );
				assert.deepEqual( found.bad, [], `${ where }: not centred` );
				assert.deepEqual( found.shared, [], `${ where }: blocks sharing a line` );
				assert.deepEqual( found.out, [], `${ where }: past the viewport` );
				assert.ok( found.scroll <= 0, `${ where }: horizontal scroll of ${ found.scroll } px` );
				assert.ok( found.tallest < 120, `${ where }: a column is ${ found.tallest } px tall (its width turned into height)` );
			}
			assert.deepEqual( page.errors, [], page.errors.join( '\n' ) );
		}

		for ( const width of [ 600, 1280 ] ) {
			const page = await newPage( { viewport: { width, height: 844 } } );
			await page.goto( PAGE, { waitUntil: 'load' } );
			const row = await parentRow( page );
			assert.equal( row.direction, 'row', `at ${ width } px the footer row is no longer a row` );
			assert.ok( row.left < 2, `at ${ width } px the site name moved: ${ row.left } px into its row` );
			assert.notEqual( row.align, 'center', `at ${ width } px the footer is centred` );
		}

		const child = await newPage( { viewport: { width: 390, height: 844 } } );
		await child.goto( PAGE, { waitUntil: 'load' } );
		assert.equal( ( await parentRow( child ) ).direction, 'column' );
		await child.addStyleTag( { content: '.wp-site-blocks .wp-block-group.is-layout-flex { flex-direction: row; }' } );
		assert.equal( ( await parentRow( child ) ).direction, 'row', 'a child cannot override the rule' );
	} )
);
