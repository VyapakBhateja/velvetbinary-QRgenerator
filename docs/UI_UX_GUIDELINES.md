# UI / UX Guidelines

## Design direction

Quiet, warm, minimal and practical. The product should feel like a small design studio, not a technical configuration console.

## Layout

- Compact top navigation with VelvetBinary identity and repository link.
- Short editorial-style heading and supporting sentence.
- Two-column workspace on desktop: controls on the left, live preview and export on the right.
- Single-column responsive layout on mobile, with preview and export placed before the detailed editor controls.

## Interaction principles

1. Prefer visible segmented choices over dropdowns for small option sets.
2. Use clear selected states and pressed semantics.
3. Provide immediate preview updates.
4. Explain validation errors close to the input.
5. Disable export until a valid destination is present.
6. Keep export resolution selection explicit.
7. Never imply a feature is available when it is only planned.

## Visual system

- Neutral off-white page background.
- White work surfaces with fine borders.
- Deep charcoal text and muted green accent.
- DM Sans for interface text and Manrope for headings.
- Rounded but restrained corners; avoid excessive shadows and decoration.
- Checkerboard preview surface communicates transparent export.

## Accessibility

- Every input has a visible label.
- Icon-only controls have accessible names.
- Toggle-like buttons expose `aria-pressed`.
- Errors use alert semantics.
- Focus indicators remain visible.
- Interactive targets are comfortably sized.
- Respect reduced-motion preferences.

## Responsive behaviour

- Desktop: two-column editor and preview.
- Tablet/mobile: preview and export first, editor below.
- Keep input controls full width on narrow screens.
- Preserve adequate contrast and tap target size.
