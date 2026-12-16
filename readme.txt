=== EstrategiaWeb Base ===
Contributors: estrategiaweb
Requires at least: 7.1
Tested up to: 7.1
Requires PHP: 8.1
Stable tag: 2.0.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A neutral block theme to build small business sites on, with the brand in a child theme.

== Description ==

EstrategiaWeb Base is a block theme made to be a parent: templates, template parts and a base theme.json with a spacing scale, fluid typography and a neutral palette. It carries no branding on purpose. Each site adds its colours, fonts and patterns in a child theme, so the parent can be updated without touching any of that.

* Templates for the front page, pages, posts, archives, search and 404.
* System fonts and no build step: nothing to download before the first paint.
* Only the styles of the blocks a page uses, with critical CSS inline.
* Translated into Spanish and Catalan.

= Recommended plugin =

None is required: the theme only uses WordPress core blocks. EstrategiaWeb Toolkit (https://wordpress.org/plugins/estrategiaweb-toolkit/) is optional and adds blocks a site may want to place itself, such as a WhatsApp button, a map or a carousel.

== Frequently Asked Questions ==

= How do I add my brand? =

Create a child theme with `Template: estrategiaweb-base` in its style.css and redefine the palette, font and size slugs in its theme.json. The parent's templates pick them up.

= Does it need the EstrategiaWeb Toolkit plugin? =

No. The theme's templates, parts and patterns only contain core blocks. The plugin is an optional companion.

== Changelog ==

= 2.0.2 =
* The footer no longer includes blocks from a plugin: templates, parts and patterns only use core blocks.
* Functions, hooks, constants and handles now use the theme's own prefix, estrategiaweb_base_ / estrategiaweb-base-.
* Theme URI is now https://estrategiaweb.es/estrategiaweb-base/.
* The arrow of select fields keeps its distance from the border and takes the text colour.

= 2.0.1 =
* Theme URI now points to the theme page, https://estrategiaweb.es/tema-base/.

= 2.0.0 =
* Renamed to EstrategiaWeb Base (slug and text domain estrategiaweb-base). Child themes must change their Template line.

= 1.3.0 =
* Blog templates: post cards in listings, single post with author box, related posts and comments.
* The header is sticky by default.
* New "FAQ (list)" style for the Accordion block.

= 1.1.0 =
* The theme no longer registers blocks: they moved to the Estrategia Web plugin.

== Copyright ==

EstrategiaWeb Base WordPress Theme, (C) 2026 Estrategia Web.
EstrategiaWeb Base is distributed under the terms of the GNU GPL.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

== Resources ==

* screenshot.png: made by Estrategia Web from the theme itself with sample text, no third-party images. License: GPLv2 or later.
