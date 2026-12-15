# AI QR Studio — Master Design System (UI/UX Pro Max)

> Source of truth derived from `ui-ux-pro-max` catalog:
> - **Product Profile**: Productivity Tool (#16) + Design System / Creative Studio (#17)
> - **Style Direction**: Bento Box Grid (#39) + Minimalism & Swiss Style (#1 / #50) + Dark Mode OLED-calibrated (#7)
> - **Typography Pairing**: `Be Vietnam Pro` (Typo #21, native Vietnamese + Latin geometric sans) + `JetBrains Mono` (Typo #9, tabular technical precision)
> - **Stack**: React 18 + Vite 4 + Semantic CSS Custom Properties + Lucide SVG Icons

## 1. Design Philosophy & Visual Hierarchy

- **Studio Workbench Architecture**: Clean, minimal top app bar (brand mark, live scannability status, theme & language switches) immediately followed by an asymmetric 12-column Bento Workspace (7-col structured controls + 5-col sticky live QR studio preview).
- **Zero Visual Clutter**: No floating neon blobs, no emoji used as UI icons, no raw hex in components, no blocking browser `alert()` dialogs.
- **Single Primary Action Per Context**: `Download PNG` is the sole high-emphasis CTA in the preview stage; `Download SVG`, `Copy Image`, and `Reset` are visually subordinate secondary/ghost actions.
- **Progressive Disclosure & Guided 2-Step Workbench**:
  - **Step 1 (Content & Payload)**: Always visible with WAI-ARIA arrow-navigable format tabs (`URL`, `Text`, `WiFi`, `Email`, `Phone`, `SMS`, `Location`), 1-click clipboard Paste, universal Clear, demo auto-select on focus, and live compiled payload preview.
  - **Step 2 (Unified Tabbed Customization)**: Single Bento card switching cleanly across 3 tabs (`Colors & Shapes` with miniature SVG QR geometry thumbnails, `Logo & Stickers` with 7-col sticker grid + local upload + URL loader, and `Frame & Advanced` with 1-click CTA caption chips + plain-language ECC & Margin).
- **Co-Located Export & Test-Scan Ergonomics**:
  - Export Resolution (`512px Web` / `1024px HD` / `2048px Print`) sits directly above the single high-emphasis `Download PNG` CTA.
  - Accessible `ScanZoomModal` (`role="dialog"`, Escape & Tab-trapped, focus-restoring) lets users test-scan at large scale before exporting.
  - Sticky `MobilePreviewBar` (`<= 1024px`) displays a live synced mini QR thumbnail and 1-tap `Download PNG` whenever the main preview card is scrolled out of view, with safe-area padding & `scroll-margin-bottom` so focused controls are never obscured.

## 2. Semantic Color Tokens (WCAG AA+ Verified)

### Light Mode (Swiss Studio Paper)
| Token | Value | Contrast Check | Usage |
|-------|-------|----------------|-------|
| `--bg-canvas` | `#F6F7F9` | — | Page canvas backdrop |
| `--bg-surface` | `#FFFFFF` | — | Primary bento cards & studio panels |
| `--bg-subtle` | `#EEF0F4` | — | Input wells, segmented tracks, inactive tabs |
| `--text-primary` | `#0F172A` | 16.65:1 on canvas | Primary headings & body |
| `--text-secondary` | `#475569` | 7.58:1 on surface | Descriptions, metadata, subtitles |
| `--text-muted` | `#526071` | 6.42:1 on surface | Helper hints, labels |
| `--accent` | `#0F766E` | 5.47:1 with `#FFFFFF` | Primary CTA, active tab, focus accent |
| `--accent-hover` | `#115E59` | 7.58:1 with `#FFFFFF` | Primary hover state |
| `--accent-soft` | `#E6F6F4` | — | Active chips, tinted selection states |
| `--border-subtle` | `#E2E8F0` | — | 1px hairline bento card borders |
| `--border-strong` | `#CBD5E1` | — | Inputs, hover borders |
| `--success` / `--success-bg` | `#047857` / `#ECFDF5` | 5.21:1 | Validated content, high QR contrast |
| `--warning` / `--warning-bg` | `#B45309` / `#FFFBEB` | 5.02:1 | Medium contrast / low error correction hint |
| `--danger` / `--danger-bg` | `#B91C1C` / `#FEF2F2` | 5.91:1 | Validation errors, poor scannability warning |

### Dark Mode (Studio Obsidian)
| Token | Value | Contrast Check | Usage |
|-------|-------|----------------|-------|
| `--bg-canvas` | `#090C10` | — | Deep OLED-calm canvas |
| `--bg-surface` | `#11161F` | — | Primary bento cards |
| `--bg-subtle` | `#19212E` | — | Input wells, segmented tracks |
| `--text-primary` | `#F1F5F9` | 16.55:1 on surface | Primary headings & body |
| `--text-secondary` | `#94A3B8` | 7.07:1 on surface | Descriptions, metadata |
| `--text-muted` | `#8B9BB2` | 6.41:1 on surface | Helper hints, labels |
| `--accent` | `#2DD4BF` | 7.77:1 with `#042F2E` | Luminous precision teal primary CTA |
| `--accent-hover` | `#5EEAD4` | 9.78:1 with `#042F2E` | Primary hover state |
| `--accent-soft` | `rgba(45, 212, 191, 0.14)` | — | Active chips & rings |
| `--border-subtle` | `#222C3C` | — | Crisp 1px dark hairline borders |
| `--border-strong` | `#334155` | — | Inputs & active outlines |
| `--success` / `--success-bg` | `#6EE7B7` / `#0B2922` | 10.17:1 | Validated states |
| `--warning` / `--warning-bg` | `#FCD34D` / `#2B210B` | 10.2:1 | Warnings |
| `--danger` / `--danger-bg` | `#FCA5A5` / `#2A1215` | 9.25:1 | Errors |

## 3. Typography & Spacing Scale

- **UI Font**: `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (weights 400, 500, 600, 700)
- **Monospace Font**: `'JetBrains Mono', ui-monospace, monospace` (hex values, dimensions, URLs, contrast ratios, `font-variant-numeric: tabular-nums`)
- **Spacing Rhythm**: 4px/8px grid (`--space-1: 4px` through `--space-12: 48px`)
- **Radii**: Cards `16px`, Inputs/Buttons `10px`, Chips/Pills `9999px`
- **Touch Targets**: All interactive controls >= 44px minimum height on mobile; 8px+ gap between adjacent targets.

## 4. Interaction, Motion & Accessibility Contract

- **No Emoji Icons**: 100% consistent `lucide-react` stroke SVG icons (`strokeWidth={1.75}`), decorative icons marked `aria-hidden="true"`.
- **Keyboard & Focus**: Visible 2px `--ring` outline with 2px offset via `:focus-visible`; skip-to-main link; Escape closes overlays; `ime-composition-enter` safe handling.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables non-essential transitions and transforms.
- **GPU-Safe Transitions**: Only transition `transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow` with shared motion tokens (`--dur-fast: 140ms`, `--dur-base: 220ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`).
- **Live Feedback**: Accessible toast region (`aria-live="polite"`) and inline field errors connected via `aria-describedby`.
