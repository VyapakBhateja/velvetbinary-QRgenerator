# QR Rendering & Export

## Supported output

PNG, square dimensions:

| Preset | Dimensions |
|---|---:|
| Tiny | 100 × 100 px |
| Standard | 500 × 500 px |
| High quality | 1,000 × 1,000 px |
| Print ready | 2,000 × 2,000 px |

All output is configured with a transparent background.

## Rendering rules

- Render the preview independently from export.
- Construct export at the exact requested dimensions.
- Do not scale a small preview screenshot to make a large export.
- Preserve the selected dot style, finder-corner style, colour and centre sticker.
- Use a quiet zone and sufficient contrast.
- Use high error correction when a centre logo/sticker obscures modules.
- Keep centre art small; the default is 22% of the QR image width.

## Scan reliability

Styling can reduce QR reliability. Real device scanning is a release requirement, not an optional polish task.

Test:
- Short and long URLs.
- Every module style and finder style.
- Sticker on and off.
- Different colours against common camera backgrounds.
- All four export dimensions.
- Print and screen viewing conditions.

The 100 px option is intended for small/simple use cases. Dense QR payloads may not scan reliably at this size.

## Transparency verification

A transparent output must contain alpha transparency, not a white fill or a checkerboard baked into the image. The checkerboard exists only in the preview UI.

## Sticker assets

Use bundled SVG assets with explicit dimensions and simple paths. Avoid remote images so downloads are deterministic and do not rely on cross-origin canvas permissions.

## Heart-shaped modules

Heart geometry is not a standard QR Code Styling module type. Add this only as a deliberate custom renderer extension. It must preserve the underlying QR matrix, finder patterns and quiet zone, then pass scan tests across payload lengths and output sizes. Do not approximate hearts by replacing arbitrary dark modules with decorative hearts if it harms the encoded data or readability.
