<?php
/**
 * Title: No results
 * Slug: estrategiaweb-base/no-results
 * Inserter: no
 *
 * The "no results" text of the listings. It is a pattern and not text in the
 * template because .html templates do not go through gettext: only a .php
 * can translate (row 11 of the Armazón).
 *
 * @package estrategiaweb-base
 */

?>
<!-- wp:paragraph -->
<p><?php esc_html_e( 'Nothing was found here. Try a different search.', 'estrategiaweb-base' ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:search {"buttonPosition":"button-inside","buttonUseIcon":true} /-->
