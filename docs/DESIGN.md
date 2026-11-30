# Design

## Direction
A calm, confident money tool you open once a month on payday. Dark by default, with the
four account colours doing the visual work: First Direct blue, Monzo coral, Plum purple,
spending green. Reference feel: Monzo's own app (one big number, colour means account,
very few words) crossed with Linear's precision. The eye lands on the payday plan, not on
setup. Setup is edited rarely, so it sits below or beside the answer, never above it.

Density: one thing per screen. One screen only.

## Layout
Shell: top bar, 64px. No sidebar.
Page max width 1440px, centred, padding 32px desktop, 16px phone. At 1440 it fills the width.
Grid at 1024 and up: two columns, 7fr | 5fr, 24px gap.
- Left: Pay card, then Setup (Expenses, Savings, Sync, footer).
- Right: Plan card, sticky 24px from the top.
Below 1024: one column in job order: Pay, Plan, Setup.
Below 768: Expenses and Savings start collapsed with count and total in their headers.
A dock (free to spend + Copy) slides up from the bottom when the plan card is scrolled away.
Row layout switches on the section's own width (container query at 560px), not the viewport.
Primary action: Copy plan, top right of the Plan card (and in the phone dock).
Breakpoints: 390, 768, 1024, 1440.

## Colour
Ratios computed with the WCAG formula, not estimated.

| Token | Dark | Light | Use | Dark vs bg / surface / surface-2 | Light vs bg / surface / surface-2 |
|---|---|---|---|---|---|
| bg | `#0B0E14` | `#F4F6FA` | Page | - | - |
| surface | `#141922` | `#FFFFFF` | Cards | - | - |
| surface-2 | `#1B2130` | `#EEF2F7` | Rows, inputs, chips | - | - |
| border | `#262E3D` | `#E2E7EE` | Dividers only | 1.42 / 1.29 / 1.18 | 1.15 / 1.24 / 1.11 |
| border-strong | `#6B778C` | `#77828F` | Input and button edges | 4.27 / 3.90 / 3.55 | 3.61 / 3.91 / 3.48 |
| text | `#EEF2F8` | `#111722` | Body | 17.19 / 15.68 / 14.30 | 16.60 / 17.96 / 15.97 |
| text-muted | `#9AA6B8` | `#556072` | Captions, meta | 7.84 / 7.15 / 6.52 | 5.88 / 6.36 / 5.66 |
| accent | `#EEF2F8` | `#111722` | Primary button only (text on it: bg colour, 17:1) | | |
| fd | `#6AA6FF` | `#2563D9` | First Direct | 7.83 / 7.14 / 6.51 | 5.02 / 5.43 / 4.83 |
| monzo | `#FF7A6E` | `#C93A30` | Monzo | 7.60 / 6.93 / 6.32 | 4.70 / 5.08 / 4.52 |
| plum | `#B794FF` | `#6E45CF` | Plum | 8.00 / 7.29 / 6.65 | 5.68 / 6.15 / 5.47 |
| spend | `#3DDC97` | `#0C7A4D` | Free to spend, success | 10.93 / 9.97 / 9.09 | 4.97 / 5.38 / 4.78 |
| danger | `#FF7A6B` | `#C0392B` | Short, remove | 7.59 / 6.92 / 6.31 | 5.03 / 5.44 / 4.84 |
| warn | `#FFB454` | `#9A5A00` | Offline | 10.95 / 9.99 / 9.11 | 5.06 / 5.47 / 4.87 |

Account colours mean the account and nothing else. Soft fills are the same colour at 14%.

## Type
System stack (SF Pro on Apple devices): native feel, no font download.
Tabular figures on every amount. Mono only for the sync code.

| Role | Size | Weight | Where |
|---|---|---|---|
| display | 40px (32px phone) | 700 | Free to spend |
| pay | 32px (28px phone) | 700 | Pay input |
| amount | 24px (22px phone) | 650 | Move amounts |
| h2 | 17px | 650 | Card titles |
| body | 15px | 400-550 | Labels, inputs |
| small | 13px | 500 | Meta, breakdown, captions |

## Spacing
4px base: 4, 8, 12, 16, 24, 32, 48. Card padding 24px desktop, 16px phone. Radius 16px cards, 10px inputs and buttons.

## Hierarchy
Hero: the Plan card. Inside it, Free to spend at display size, the three moves at amount size.
Picture: the split bar shows the whole pay divided four ways. Each move row has its account
icon in its colour, so the rows are the legend. Status is colour (sync dot, short in red).
Icons: Lucide, inline SVG sprite. 20px in rows and buttons, 16px in meta.

## Copy
Under 60 words on screen outside the data. Labels 3 words or fewer. No helper paragraphs.
Rows on phones carry no per-field labels: £ prefix and aria-labels do the work.
Empty states: heading up to 6 words, one button.

## Components
Buttons: 44px tall, radius 10px. Primary: accent fill. Secondary: border-strong edge. Ghost: none.
Inputs: 44px, surface-2 fill, 1px border-strong, £ prefix inside. Focus: 2px focus ring, 2px offset.
Segmented control (FD | Monzo): the active side fills with the account's soft colour.
Remove: 44px icon button, danger on hover.
Toast: bottom centre, with Undo after a removal (5s).

## Motion
Personality: Playful (personal app). 150 to 300ms. Small spring on the split bar only.
Curves: enter `cubic-bezier(0.16, 1, 0.3, 1)`, move `cubic-bezier(0.4, 0, 0.2, 1)`,
spring `cubic-bezier(0.34, 1.25, 0.64, 1)`.
Durations: fast 150ms (hover, press, toggles), base 200ms (rows, toast, dock), slow 300ms (count-up).
Exits about a third faster than entrances.
Entrance: first paint only. Plan rows fade and rise 8px, 40ms apart, done in under 400ms.
Moments:
1. Plan amounts tween to their new value (240ms) and the changed row tints for 300ms.
2. Split bar segments re-proportion with the small spring (280ms, transform only).
3. Added rows fade and rise in (200ms). Removed rows fade and shrink to 0.97 (140ms), then Undo.
Also: press scales to 0.97, chevrons rotate, Copy turns into "Copied", Free to spend counts up once per session.
Reduced motion: no movement, no count-up, no spring. Changes become a 150ms fade.
Never: `transition: all`, fade-up on every card, bounce on cards, shimmer, glow, parallax, anything over 300ms.

## Screens
### Main - one screen
Job: on payday, type what landed in First Direct and see exactly what to move to Monzo and Plum.
Hero: the Plan card (split bar, three moves, Free to spend).
Layout: 1440 - Pay top left, Plan sticky on the right, Setup under Pay. 390 - Pay, then the whole
Plan above the fold, then collapsed Setup, then Sync.
Words: under 60.

## Never
- Setup above the answer.
- Purple-to-blue gradients, glass, heavy shadows, emoji headings.
- A centred narrow column with empty sides at 1440.
- Grey-on-grey 13px everywhere, identical cards, text-only numbers.
- Helper paragraphs under fields.
- Changing the data shape, the localStorage keys, the sync code or the /state API from a design task.

## Accessibility
Every text pair 4.5:1 or better on every surface; control edges 3:1. Visible focus rings.
Touch targets 44px. Inputs labelled (visible or aria-label). Respects reduced motion.
