# Development & Implementation Roadmap

## Delivery approach

Build a reliable QR-generation and export workflow first. Add visual options only after the underlying QR remains scannable. Work in small, testable increments.

## Phase 1 — Foundation

- [x] Create a static HTML/CSS/JavaScript project.
- [x] Establish modular source folders.
- [x] Build the responsive single-page studio.
- [x] Define a centralized UI state model.

## Phase 2 — QR engine

- [x] Integrate QR Code Styling.
- [x] Validate and normalize web URLs.
- [x] Generate a live preview.
- [x] Keep all QR rendering client-side.

## Phase 3 — Customization

- [x] Square, rounded and circular module options.
- [x] Square, rounded and circular finder-corner options.
- [x] Colour presets and custom HEX colour input.
- [x] Bundled SVG centre-sticker assets.
- [x] Adjustable centre-sticker size.
- [ ] Implement heart-shaped modules with a custom renderer.
- [ ] Add a larger categorized sticker collection.

## Phase 4 — Export

- [x] PNG export at 100 × 100.
- [x] PNG export at 500 × 500.
- [x] PNG export at 1,000 × 1,000.
- [x] PNG export at 2,000 × 2,000.
- [x] Transparent export configuration.
- [x] Safe filenames based on the optional QR name.
- [ ] Add SVG export after the PNG workflow is validated.

## Phase 5 — Quality assurance

- [ ] Test URL edge cases (scheme omitted, query strings, fragments, internationalized domains).
- [ ] Scan exported files with multiple Android and iOS camera apps.
- [ ] Verify all sizes and alpha transparency programmatically.
- [ ] Test long URLs and high QR version counts.
- [ ] Test contrast, sticker size and quiet-zone safety.
- [ ] Test narrow mobile screens and keyboard accessibility.
- [ ] Add automated browser smoke tests.

## Phase 6 — Release

- [x] Add GitHub Pages workflow.
- [ ] Enable GitHub Pages from GitHub Actions in repository settings.
- [ ] Confirm production URL and test a production download.
- [ ] Add screenshots and release notes.

## Suggested implementation sequence

1. Stabilize QR generation and PNG export.
2. Validate scanning at each output size.
3. Build and test heart-shaped module rendering.
4. Expand sticker library and custom uploads.
5. Add SVG export and quality-of-life enhancements.

## Acceptance checklist

- URL is required and invalid input is explained clearly.
- Preview updates without a page reload.
- No background is baked into the exported PNG.
- Export dimensions exactly match the selected size.
- Sticker and styling are retained in every export.
- A quiet zone remains around the QR modules.
- QR output scans reliably in real-world tests.
- Layout works on desktop and mobile.
