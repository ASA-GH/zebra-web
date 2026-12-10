# Sydney Opera House Homepage Reference

## Source

- URL: https://www.sydneyoperahouse.com/
- Captured: 2026-12-10, approximately 20:23–20:51 UTC
- Tool: Chrome DevTools MCP in an isolated browser context
- Device pixel ratio: 1

This directory is the current reference for the responsive homepage recreation. Materials outside `docs/reference/soh-homepage/` must not be used as the source of truth for the new Pixso designs or implementation.

## Contents

- [Breakpoint matrix](BREAKPOINTS.md): confirmed breakpoints, representative frames, boundary checks, and layout rules.
- [Interactive states](INTERACTIONS.md): menus, search, video, tabs, hover, and keyboard focus.
- [Asset manifest](ASSETS.md): current media, fonts, stylesheets, and data files.
- [Pixso frame specification](PIXSO.md): the seven frames and reusable variants for the next issue.
- `screenshots/`: full-page captures after lazy-loaded images have been requested.
- `states/`: interactive-state captures.
- `data/`: raw measurements, DOM, CSS, tokens, and asset URLs.
- `capture-metrics.js`: browser-side measurement function used at every viewport.
- `prepare-capture.js`: browser-side lazy-load preparation used before final screenshots.
- `build-summary.cjs`: regenerates `data/breakpoint-summary.json` from the raw measurements.

## Capture method

1. Read the currently deployed CSS and enumerate its media rules.
2. Confirm the homepage breakpoints using computed layout at each exact breakpoint and at the preceding pixel.
3. Use 375 px as the representative of the default mobile range below 576 px; it is not presented as an additional CSS breakpoint.
4. Use 1920 px only as a wide-screen verification, not as an additional design breakpoint.
5. Scroll through the page before final screenshots so visible lazy-loaded images are loaded.
6. Exclude analytics pixels and unrelated hidden navigation content from content-image checks.

## Scope and limitations

- This issue covers the homepage only, not destination pages or the complete checkout/account workflows.
- Editorial content is a dated snapshot and may change independently of the layout.
- The Hero is a moving video, so identical pixels between captures are not expected.
- Search autocomplete and result submission were not captured.
- Arrow-key movement between tabs was not verified; keyboard entry into the first card was verified.
- No Pixso frames were created in this issue. The editable target file for the next issue is linked in [PIXSO.md](PIXSO.md).
