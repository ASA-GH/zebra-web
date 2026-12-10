# Pixso Frame Specification

Target design file: https://pixso.net/app/design/tzwtgD7EsYrSM77svl13rw

The file is editable. No frames were created as part of issue #3.

## Required homepage frames

Create these seven editable frames from the current reference:

1. `Home / 375 / Mobile <576` — default mobile layout.
2. `Home / 576` — first container breakpoint.
3. `Home / 768` — navigation, Hero, and card-grid transition.
4. `Home / 992` — inline search, 3:1 Hero, and desktop Footer transition.
5. `Home / 1200` — 1140 px container.
6. `Home / 1400` — 1320 px container and desktop mega navigation.
7. `Home / 1600` — final confirmed CSS breakpoint.

Use [BREAKPOINTS.md](BREAKPOINTS.md) for dimensions and [INTERACTIONS.md](INTERACTIONS.md) for variants. The 1920 px capture is a verification reference only and does not require a separate homepage frame.

Use Auto Layout and content-driven heights. Do not flatten the screenshots into background images and do not hardcode page heights from the captures.

## Reusable components

- Header, logo, primary navigation, utility controls, and menu trigger.
- Compact navigation panel and four-column desktop mega menu.
- Inline search and mobile search panel.
- Hero media, title, CTA, and pause/resume control.
- Section heading and Highlights tab list.
- Event card, tour card, stream card, and page card.
- Resident-company logo grid.
- Footer content areas and social links.

## Required variants and state references

- `Navigation / Open 375` from `states/menu-open-375.webp`.
- `Navigation / Open 1399` from `states/menu-open-1399-before-1400.webp`.
- `Navigation / Open 1400` from `states/menu-open-1400.webp`.
- `Search / Open 375` from `states/search-open-375.webp`.
- `Hero / Playing` and `Hero / Paused` from the corresponding state captures.
- `Highlights / Events`, `Highlights / Tours`, and `Highlights / Stream`.
- `Card / Hover` and `Card / Focus Visible`.

Use the current content and asset URLs in `data/dom.json` and `data/assets.json`. Do not mix these frames with screenshots or editorial data from the older reference directories.
