# Technical Architecture

## 1. Architecture summary

A static, client-only application built with HTML5, CSS3 and vanilla JavaScript. The QR rendering library runs in the browser. GitHub Pages serves static assets; no application server or database is required.

```text
index.html
   |
   +--> UI controls (HTML/CSS)
   |
   +--> app.js (state + event handling)
          |
          +--> validators.js
          +--> sticker-library.js
          +--> qr-generator.js
          +--> export-manager.js
                   |
                   +--> QR Code Styling
                         |
                         +--> Live SVG preview
                         +--> PNG export
```

## 2. Dependencies

- QR Code Styling 1.9.2, loaded from jsDelivr.
- Google Fonts (DM Sans and Manrope), used as progressive enhancement.
- No framework, package manager or build step.

The project should remain usable with a simple static file server. For strict offline use, vendor the pinned QR library and fonts into the repository in a later hardening pass.

## 3. Module responsibilities

| File | Responsibility |
|---|---|
| `js/app.js` | UI events, state, preview coordination |
| `js/validators.js` | URL validation, URL normalization, safe filename |
| `js/sticker-library.js` | Bundled SVG sticker data URLs |
| `js/qr-generator.js` | QR Code Styling configuration and rendering |
| `js/export-manager.js` | Allowed output sizes and export orchestration |
| `css/styles.css` | Design tokens and primary layout |
| `css/components.css` | Controls and interaction details |
| `css/responsive.css` | Responsive and reduced-motion rules |

## 4. State model

The app state is intentionally small:

- `url`: user-entered destination.
- `name`: optional export name.
- `sticker`: selected sticker key or `none`.
- `dot`: selected module style.
- `corner`: selected finder frame style.
- `colour`: six-digit HEX foreground colour.
- `stickerSize`: centre image size percentage.

The preview and export configuration are derived from this state. Do not maintain separate, independently-mutated configuration objects.

## 5. Rendering and export

The preview uses SVG rendering for crisp display. Export constructs a fresh QR renderer at the exact output dimensions; it must not upscale a screenshot of the small preview. Background is configured as transparent. Error correction is raised when a centre image is used.

## 6. Security and privacy

- URL input is encoded locally; no application API receives it.
- Only HTTP and HTTPS URL schemes are accepted.
- Never insert user-provided URL text into HTML using `innerHTML`.
- Keep dependencies pinned to explicit versions.
- Avoid untrusted remote sticker URLs in export to reduce canvas taint and privacy risks.
- No analytics or tracking by default.

## 7. Known limitations and engineering notes

- Heart-shaped modules are not a built-in QR Code Styling dot type. A custom renderer is required; the UI does not advertise a heart option as if it worked.
- Finder shape options are constrained by the rendering library's supported styles.
- The first release depends on a CDN for the QR library and Google Fonts.
- The smallest output can be difficult to scan for dense URLs. Small exports are offered as an option, not guaranteed as universally scannable.
