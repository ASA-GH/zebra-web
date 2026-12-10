# Interactive States

## Header and mega navigation

The menu trigger is available at every measured viewport. Opening the menu adds `soh--additional-navigation-open` to the body, sets `data-state="open"` on `.additional-navigation`, and changes the trigger to a close icon.

- [Mobile menu at 375 px](states/menu-open-375.webp): compact list with submenu arrows.
- [Compact menu at 1399 px](states/menu-open-1399-before-1400.webp): the same compact presentation immediately before the desktop breakpoint.
- [Desktop mega menu at 1400 px](states/menu-open-1400.webp): light panel with four content columns.
- The Header itself remains `position: relative`; it is not a fixed or sticky header.

## Search

- [Desktop search input at 1400 px](states/search-focus-1400.webp): inline form in the Header, shown from 992 px.
- [Mobile search panel at 375 px](states/search-open-375.webp): white panel below the Header with an underlined input.

Opening mobile search adds `soh--search-open` to the body and displays `#search-dialog`. Autocomplete results and result submission are outside this capture.

## Hero video

The current video uses `autoplay`, `muted`, `loop`, `playsInline`, and `preload="auto"`; native controls are disabled. A separate pause/resume button is provided.

- [Playing state](states/hero-playing-1400.webp)
- [Paused state](states/hero-paused-1400.webp)

The intrinsic video dimensions are 1200 × 400. The poster and HLS source are listed in [ASSETS.md](ASSETS.md).

## Highlights tabs

- Events: 12 cards, default panel, URL hash `#events`. The full-page default captures are in `screenshots/`.
- Tours: 12 cards, URL hash `#tours`. [Tours capture](states/tours-1400.webp).
- Stream: 6 cards, URL hash `#stream`. [Stream capture](states/stream-1400.webp).

All three panels exist in the DOM. Only the selected panel is visible. The final Tours and Stream screenshots were taken after visible lazy-loaded images were ready.

Pressing Tab from the last tab moves keyboard focus to the first event card. Arrow-key switching between tabs was not verified.

## Card hover and keyboard focus

- [Hover state](states/card-hover-1400.webp): the image transform is `scale(1.05)` and the title link is underlined.
- [Keyboard focus state](states/card-focus-1400.webp): keyboard focus shows a 2 px black outline with 1 px offset; the title remains underlined.

The focus capture was reached using the keyboard Tab key and matches `:focus-visible`, not only programmatic `:focus`.

## Footer

Responsive Footer layouts are included in every full-page screenshot. No additional Footer disclosure or accordion interaction was found in the captured accessibility tree. The principal transition is the grid change at 992 px documented in [BREAKPOINTS.md](BREAKPOINTS.md).
