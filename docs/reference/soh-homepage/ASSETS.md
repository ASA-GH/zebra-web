# Asset Manifest

## Inventory

The current homepage DOM contains:

- 48 content image elements across the Header, main content, Footer, and all tab panels.
- 24 images with additional `<source>` elements.
- One Hero video.
- Seven font-face declarations, including VideoJS and six LL Circular Pro variants.
- Two deployed stylesheets, saved as `data/soh-delta0.css` and `data/soh-delta1.css`.

`data/assets.json` records alt text, fallback URLs, current URLs, `srcset`, `sizes`, `<source>` variants, intrinsic dimensions, and lazy-loading attributes. Analytics pixels are excluded from content-image checks.

## Hero media

- HLS source: `https://previews.soh.lookatme.au/77001/9fbeea5e-81af-4d0c-8e70-2f4c2e890e12/9fbeea5e-81af-4d0c-8e70-2f4c2e890e12s.m3u8`
- Poster: `https://www.sydneyoperahouse.com/sites/default/files/lookatmedam/1141504.jpg`
- Intrinsic dimensions: 1200 × 400.
- Media CSS uses `object-fit: cover` and responsive aspect ratios documented in [BREAKPOINTS.md](BREAKPOINTS.md).

The HLS URL and any time-limited media tokens must be revalidated when local assets are prepared for implementation.

## Fonts

The deployed font families are:

- LL Circular Pro Book and Book Italic.
- LL Circular Pro Bold and Bold Italic.
- LL Circular Pro Black and Black Italic.
- VideoJS for the player icon font.

The CSS exposes WOFF2 and WOFF sources. Noto Sans families and Arial appear as fallbacks in computed styles. Font licensing and Cyrillic coverage must be reviewed before reusing these fonts for the Russian Zebra website.

## Raw data

- `assets.json`: image and video manifest.
- `design-tokens.json`: computed custom properties and font-face declarations. The 2292 custom properties belong to the whole global theme and are not all used by this homepage.
- `stylesheets-and-media.json`: deployed stylesheet URLs and media-query counts.
- `media-rule-details.json`: selectors and sample declarations grouped by media query.
- `dom.json`: captured Header, main content, Footer, mega navigation, and search dialog markup.
- `soh-delta0.css` and `soh-delta1.css`: fresh copies of the deployed CSS.
- `breakpoint-summary.json`: normalized layout measurements.

Image files were not downloaded in this issue. The manifest preserves the current sources for the Pixso and implementation stages; those stages should localize required assets and check them again rather than relying on older downloads.
