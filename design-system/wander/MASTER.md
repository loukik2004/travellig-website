# Wander — Design System (`ui-ux-pro-max`)

- **Style**: Apple-inspired Minimal Swiss (`Inter`, crisp whitespace, frosted glass header, 3D orbital hero, pointer-tracked 3D card tilt).
- **Palette**:
  - Background: `#ffffff`
  - Surface: `#f5f5f7`
  - Primary Text: `#1d1d1f` (contrast > 15:1 on white)
  - Muted Text: `#6e6e73` (contrast >= 4.5:1 on white)
  - Accent: `#0071e3`
- **Typography**: `Inter` (400, 500, 600, 700) with tight display tracking (`-0.045em`).
- **Spacing Rhythm**: 4/8px scale (`--space-1: 4px`, `--space-2: 8px`, `--space-3: 16px`, `--space-4: 24px`, `--space-5: 32px`, `--space-6: 48px`).
- **Accessibility & Motion**:
  - SVG icons with consistent `1.5px` stroke and `aria-hidden="true"` when decorative.
  - Minimum `44px` touch target height on interactive buttons and tabs.
  - `@media (prefers-reduced-motion: reduce)` disables orbital spin, card tilt, and entrance animations.
