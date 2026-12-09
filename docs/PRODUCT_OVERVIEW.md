# Product Overview

## 1. Product vision

VelvetBinary QR Studio is a lightweight, browser-based QR design tool. It helps anyone turn a destination URL into a recognizable, polished QR code without installing software or creating an account.

**Product promise:** Enter a link, make it yours, download a transparent PNG.

## 2. Target users

- Small businesses and independent creators making QR codes for packaging, menus, cards and social profiles.
- Designers who need a quick QR asset that fits a visual identity.
- Everyday users who need a custom QR code without a complex design suite.

## 3. Core user journey

1. Enter a destination URL and optional QR name.
2. Select an optional centre sticker.
3. Customize module pattern, finder corners and foreground colour.
4. Review the live preview.
5. Select an export size and download a transparent PNG.

## 4. MVP scope

| Capability | MVP behaviour |
|---|---|
| Destination | HTTP/HTTPS URL input, validation and normalization |
| Name | Optional name used as the downloaded filename |
| Sticker | Bundled SVG centre stickers and no-sticker choice |
| Module pattern | Square, rounded and circular |
| Decorative hearts | Future custom rendering extension |
| Finder corners | Square, rounded and circular |
| Colour | Presets and custom solid colour |
| Preview | Live in-browser preview |
| Export | Transparent PNG at 100, 500, 1,000 and 2,000 px |
| Hosting | Static GitHub Pages deployment |

## 5. Product principles

- Minimal steps and low visual complexity.
- Immediate visual feedback.
- No account, backend or unnecessary data collection.
- Scannability takes priority over decoration.
- Transparent export must be genuine alpha transparency.
- Mobile and desktop usability from the first release.

## 6. Out of scope for the first release

User accounts, hosted QR analytics, dynamic redirect URLs, server-side storage, bulk generation, paid plans, SVG export UI, design sharing and custom image uploads.

## 7. Success criteria

A first-time user can create and download a QR code without instructions. Every exported resolution is the requested square size, has a transparent background, preserves selected styling and remains scannable on common mobile devices.
