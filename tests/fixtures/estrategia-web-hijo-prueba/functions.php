<?php
/**
 * Test child of the parent theme. It no longer declares consent categories:
 * the cookie notice moved to the plugin in 0.7.0 and this test WordPress has
 * the Estrategia Web plugin with the "consent" module turned OFF (see
 * tests/fixtures/setup/setup.php).
 *
 * 17-10-2026: the post field prueba_direccion and the CSS of the two carousel
 * grids (rejilla-prueba, rejilla-impar) left with the carousel and map tests
 * for the plugin (armazon-wp-sitio, modules/<block>/tests/wp/). What stays
 * here is what the theme's own tests need.
 *
 * @package estrategia-web-hijo-prueba
 */

// A STICKY 80 px header, like Lavandería's, only on /prueba-anclas/
// (tests/anchors.test.mjs): an anchor's target must not end up under it.
// The height is declared by the token a child sets in its theme.json
// (settings.custom.layout.cabecera); here, by hand. Only on that page: on the
// others it would cover what other tests click.
add_action(
	'wp_head',
	static function () {
		if ( is_page( 'prueba-anclas' ) ) {
			echo '<style>:root{--wp--custom--layout--cabecera:80px}.wp-site-blocks>header{position:fixed;inset:0 0 auto;height:80px;z-index:10;background:#fff;box-sizing:border-box}</style>';
		}
	}
);

// A footer of a child's own, only on /prueba-pie/ (tests/footer.test.mjs): what
// a footer usually holds, so that the parent's centring on phones is seen on
// markup that is not the parent's. The template part's wrapper stays.
add_filter(
	'render_block_core/template-part',
	static function ( $html, $block ) {
		if ( ! is_page( 'prueba-pie' ) || 'footer' !== ( $block['attrs']['slug'] ?? '' ) ) {
			return $html;
		}

		$p      = static fn( string $text ): string => '<!-- wp:paragraph --><p>' . $text . '</p><!-- /wp:paragraph -->';
		$column = static fn( string $width, string $content ): string => '<!-- wp:column {"width":"' . $width . '"} --><div class="wp-block-column" style="flex-basis:' . $width . '">' . $content . '</div><!-- /wp:column -->';
		$group  = static fn( string $layout, string $content ): string => '<!-- wp:group {"layout":' . $layout . '} --><div class="wp-block-group">' . $content . '</div><!-- /wp:group -->';
		$link   = static fn( string $label ): string => '<!-- wp:navigation-link {"label":"' . $label . '","url":"#"} /-->';
		$item   = static fn( string $label ): string => '<!-- wp:list-item --><li><a href="#">' . $label . '</a></li><!-- /wp:list-item -->';

		$content = '<!-- wp:columns --><div class="wp-block-columns">'
			. $column( '33.33%', $p( 'Columna uno' ) )
			. $column( '66.66%', $p( 'Columna dos' ) )
			. '</div><!-- /wp:columns -->'
			. '<!-- wp:columns {"isStackedOnMobile":false} --><div class="wp-block-columns is-not-stacked-on-mobile">'
			. $column( '200px', $p( 'Columna tres' ) )
			. $column( '50%', $p( 'Columna cuatro' ) )
			. '</div><!-- /wp:columns -->'
			. $group( '{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}', $p( 'Fila uno' ) . $p( 'Fila dos' ) )
			. $group( '{"type":"flex","orientation":"vertical","justifyContent":"left"}', $p( 'Pila uno' ) . $p( 'Pila dos' ) )
			. $group( '{"type":"grid","columnCount":2}', $p( 'Celda uno' ) . $p( 'Celda dos' ) )
			. '<!-- wp:navigation {"overlayMenu":"never","layout":{"type":"flex","justifyContent":"left"}} -->'
			. $link( 'Inicio' ) . $link( 'Contacto' )
			. '<!-- /wp:navigation -->'
			. '<!-- wp:navigation {"overlayMenu":"never","layout":{"type":"flex","orientation":"vertical"}} -->'
			. $link( 'Aviso' ) . $link( 'Privacidad' )
			. '<!-- /wp:navigation -->'
			. '<!-- wp:list --><ul class="wp-block-list">' . $item( 'Primer enlace' ) . $item( 'Segundo enlace' ) . '</ul><!-- /wp:list -->'
			. '<!-- wp:social-links --><ul class="wp-block-social-links"><!-- wp:social-link {"url":"#","service":"mastodon"} /--><!-- wp:social-link {"url":"#","service":"github"} /--></ul><!-- /wp:social-links -->'
			. '<!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">Botón de prueba</a></div><!-- /wp:button --></div><!-- /wp:buttons -->'
			. '<!-- wp:paragraph {"style":{"typography":{"textAlign":"left"}}} --><p class="has-text-align-left">Texto a la izquierda</p><!-- /wp:paragraph -->';

		return '<footer class="wp-block-template-part">' . do_blocks( $content ) . '</footer>';
	},
	10,
	2
);
