# Breakpoint Matrix

## Confirmed homepage breakpoints

The deployed CSS contains `576`, `768`, `992`, `1200`, `1400`, and `1600` breakpoints. The 375 px frame represents the default layout below 576 px. The 1920 px capture is a verification of wide-screen behavior.

| Frame | Container max-width | Article width | Event cards per row | Event card width | Page cards per row | Inline search | Hero layout |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| [375 mobile](screenshots/375-mobile.webp) | none | 343 px | 2 | 171.5 px | 1 | hidden | Split media and content |
| [576](screenshots/576.webp) | 540 px | 508 px | 2 | 254 px | 1 | hidden | Split media and content |
| [768](screenshots/768.webp) | 720 px | 688 px | 4 | 172 px | 3 | hidden | Overlay, 16:9 |
| [992](screenshots/992.webp) | 960 px | 928 px | 4 | 232 px | 3 | flex | Overlay, 3:1 |
| [1200](screenshots/1200.webp) | 1140 px | 1108 px | 4 | 277 px | 3 | flex | Overlay, 3:1 |
| [1400](screenshots/1400.webp) | 1320 px | 1288 px | 4 | 322 px | 3 | flex | Overlay, 3:1 |
| [1600](screenshots/1600.webp) | 1320 px | 1288 px | 4 | 322 px | 3 | flex | Overlay, 3:1 |
| [1920 wide check](screenshots/1920-wide-check.webp) | 1320 px | 1288 px | 4 | 322 px | 3 | flex | Overlay, 3:1 |

The event grid has four CSS grid tracks at every measured width. Below 768 px, each event card spans two tracks, producing two visual cards per row. From 768 px, each card spans one track.

## Boundary checks

| Boundary | Confirmed change |
| --- | --- |
| 575 → 576 | The fluid default container becomes a 540 px container. The two-card mobile event layout remains. |
| 767 → 768 | Container becomes 720 px; primary navigation appears; event cards change from two to four per row; page cards change from one to three columns; Hero changes from split content to an overlay. |
| 991 → 992 | Container becomes 960 px; inline search appears; Hero changes to 3:1; Footer changes to the four-track desktop grid. |
| 1199 → 1200 | Container becomes 1140 px; cards resize fluidly. |
| 1399 → 1400 | Container becomes 1320 px; mega navigation changes from the compact list to the four-column desktop presentation. |
| 1599 → 1600 | No visible homepage change in the measured components. The 1600 rule mainly adds generic grid utilities and account-specific layout. |

The `568` and `1024/1025` rules found in the deployed stylesheet target unrelated components and do not introduce another homepage frame.

## Header and typography

- Header height is 97 px at every measured width.
- The primary navigation is hidden below 768 px and visible from 768 px.
- The inline search form is hidden below 992 px. The search button remains available and opens the search panel instead.
- Body text is 16/24 px in all measured frames.
- Section `h2` text is 28/35 px below 768 px and 32/40 px from 768 px.
- Hero title text is 36/45 px below 768 px and 48/60 px from 768 px.
- Event card headings are 24/30 px in the measured frames.

## Hero heights

| Viewport | Measured Hero height |
| ---: | ---: |
| 375 | 419.94 px |
| 576 | 533 px |
| 768 | 432 px |
| 992 | 330.66 px |
| 1200 | 400 px |
| 1400 | 466.66 px |
| 1600 | 533.33 px |
| 1920 | 640 px |

Below 768 px, the Hero consists of a 16:9 media area followed by the content block. At 768–991 px, it uses an overlay with 16:9 media. From 992 px, it uses an overlay with 3:1 media.

## Footer

- Below 992 px, the Footer container uses two explicit grid tracks and reflows its content areas.
- From 992 px, it uses four explicit grid tracks.
- Exact track sizes and item rectangles are stored in each `data/*-metrics.json` file.

## Overflow

No persistent horizontal overflow was found at the final measured widths. A transient measurement at 576 px was recaptured after the page settled and produced no overflowing elements.

Raw values for every exact breakpoint and each preceding pixel are in `data/breakpoint-summary.json`.
