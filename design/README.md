# Site design

Design approved in December 2026. Original source: the "Sito Atletica Avis Sansepolcro" canvas on claude.ai
(https://claude.ai/artifact/LAzgGKhLm4aFbUHg7zsCJW).

## What is in this folder

| Folder | Contents |
|---|---|
| `png/` | Images of the boards: style guide, home, article, home on a phone. Look at these to understand the intended look. |
| `anteprima/` | The same boards as HTML pages that open in the browser (double click), with fonts and photos included. |
| `mockup/` | Canvas source files (`.dc.html`), including Gran Prix and Tesserati with their filters. They only render properly inside the claude.ai canvas; here they are a markup reference. |

The real site (`src/`) implements this design with Tailwind CSS: `src/app/globals.css` holds the colours (`@theme`) and the repeated components. Colour and component names below are given with their Tailwind token or CSS class.

## Style guide

### Direction

A real sports club site, not a landing page: big photos of our races, big headings, sections alternating between a coloured block and a photo. White and blue like the club shirt and the Triathlon Altotevere site (same family). Avis red stays only in the logo and in alerts.

Structural inspiration: sslazioatletica.org (full-screen team photo, huge heading, ribbons, photo cards). Do not copy its colours.

### Colours

| Name | Hex | Token | Use |
|---|---|---|---|
| Blu Altotevere | `#004DBF` | `blue-600`, `action` | Main colour: buttons, links, bands, ribbons. Same as the triathlon site. White on top: 7.5:1. |
| Azzurro maglia (shirt blue) | `#3C78D2` | `blue-400` | Graphics, bars, big numbers, lines. Not for small text. |
| Blu scuro (dark blue) | `#00378C` | `blue-700`, `action-hover` | Footer, button hover, overlay on photos. |
| Blu notte (night blue) | `#0B1F4A` | `blue-900`, `heading` | Headings and important text. Never as a large background. |
| Cielo (sky) | `#EEF4FD` | `blue-50` | Background of alternating sections. |
| Page background | `#F6F8FB` | `gray-50`, `page` | General background. |
| White | `#FFFFFF` | `white` | Cards, header, main background. |
| Text | `#394657` | `gray-700`, `body` | Normal text. |
| Secondary text | `#4E5D71` | `gray-600` | Dates, captions, breadcrumbs. |
| Borders | `#DCE3EC` | `gray-200`, `line` | Card and row borders. |
| Rosso Avis | `#E00018` | `avis-red` | Logo and alerts only. Never backgrounds, never buttons. |

Full blue scale: 50 `#EEF4FD`, 100 `#D8E6FA`, 200 `#B0CCF4`, 300 `#7FAAEA`, 400 `#3C78D2`, 500 `#1F63CC`, 600 `#004DBF`, 700 `#00378C`, 800 `#062B6B`, 900 `#0B1F4A`.

Gran Prix podium: gold `#D9A21B` (number `#9A7200`), silver `#9AA6B2` (number `#6A7A8F`), bronze `#B86E3C`.
Messages: success `#1E8C4B`, warning `#B86E00`, error `#C70016`.

Proportions on a page: about 60% white, 15% sky, 13% blue, 10% night blue, 2% red.

Avoid: pastel blue (`#6EC1EC`), large red or black backgrounds, gradients, shadows, glows, green as main colour (it belongs to the triathlon), red on buttons.

### Fonts

- **Bebas Neue** for headings and numbers, always uppercase, line height 0.98 (`.display`).
- **Poppins** 400/500/600 for everything else. Text 16–18 px, line height 1.7.
- Hosted on the site (`src/fonts`, SIL OFL licence): no calls to Google Fonts.

Heading scale: display 120–150 px, H1 80–96 px, H2 56 px, H3 36 px, numbers 44–64 px.
Eyebrow (`.eyebrow`): Poppins 600, 13 px, uppercase, letter spacing 0.2 em.

### Components

- **Ribbon** (`.ribbon`): label with swallow-tail ends (`clip-path`), blue with white text; white on blue blocks; night blue for categories.
- **Buttons** (`.button`): 3–4 px corners, spaced uppercase. Solid Blu Altotevere; night-blue outline on white; white on blue blocks.
- **Inner page header** (`PageHero`): full-width photo with a `rgba(0,55,140,.74)` overlay, white heading, breadcrumbs, short white bar.
- **Split block**: half Blu Altotevere with white text, half photo.
- **Photo card**: photo with a translucent dark-blue band at the bottom and a white heading.
- **News card** (`.news-card`): 16:10 photo, blue uppercase date, night-blue Bebas heading.
- **Standings row** (`.standings__row`): white card with a gold/silver/bronze left border for the podium, position and points in Bebas, bar in shirt blue.
- **Athlete card**: blue circle with initials, name in Bebas, category in a night-blue ribbon.

No shadows, no gradients. Only light animations (photo zoom on hover), turned off with `prefers-reduced-motion`.

### Accessibility

Contrast at least 4.5:1 for normal text, touch targets of at least 44 px, visible focus (`#3C78D2` outline), alt text on photos, dropdown menu below 1100 px.
