Mode: Showcase (the Plan card's split ring only; the rest of the app follows the craft rules in Motion)

# Design

## Direction
A calm, confident money tool you open once a month on payday, with one moment of theatre:
your pay lands as a full ring and gets carved into accounts. Dark by default. Account colours
do the visual work, and the user picks them (8-colour palette). Spending is always green.
Reference feel: Monzo's own app (one big number, colour means account, very few words)
crossed with Linear's precision. The eye lands on the ring, not on setup. Setup is edited
rarely, so it sits below or beside the answer, never above it.

Density: one thing per screen. One screen only.

## Layout
Shell: top bar, 64px. No sidebar.
Page max width 1440px, centred, padding 32px desktop, 16px phone. At 1440 it fills the width.
Grid at 1024 and up: two columns, 7fr | 5fr (min 400px), 24px gap.
- Left: Pay card, then Setup (Accounts, Expenses, Savings, Sync, footer).
- Right: Plan card, sticky 24px from the top. Ring 300px (240px on laptops under 860px tall).
Below 1024: one column in job order: Pay, Plan, Setup. Ring 260px on phones.
Below 768: Accounts, Expenses and Savings start collapsed with count and total in their headers.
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
| text | `#EEF2F8` | `#111722` | Body, the "pay" ring before it splits | 17.19 / 15.68 / 14.30 | 16.60 / 17.96 / 15.97 |
| text-muted | `#9AA6B8` | `#556072` | Captions, meta | 7.84 / 7.15 / 6.52 | 5.88 / 6.36 / 5.66 |
| accent | `#EEF2F8` | `#111722` | Primary button only (text on it: bg colour, 17:1) | | |
| spend | `#3DDC97` | `#0C7A4D` | Free to spend, success. Reserved, never an account colour | 10.93 / 9.97 / 9.09 | 4.97 / 5.38 / 4.78 |
| danger | `#FF7A6B` | `#C0392B` | Short, remove | 7.59 / 6.92 / 6.31 | 5.03 / 5.44 / 4.84 |
| warn | `#FFB454` | `#9A5A00` | Offline | 10.95 / 9.99 / 9.11 | 5.06 / 5.47 / 4.87 |

Account palette (user picks one per account):

| Token | Dark | Light | Dark vs bg / surface / surface-2 | Light vs bg / surface / surface-2 |
|---|---|---|---|---|
| c-blue | `#6AA6FF` | `#2563D9` | 7.83 / 7.14 / 6.51 | 5.02 / 5.43 / 4.83 |
| c-coral | `#FF7A6E` | `#C93A30` | 7.60 / 6.93 / 6.32 | 4.70 / 5.08 / 4.52 |
| c-violet | `#B794FF` | `#6E45CF` | 8.00 / 7.29 / 6.65 | 5.68 / 6.15 / 5.47 |
| c-teal | `#4FD1C5` | `#0F7C74` | 10.36 / 9.45 / 8.62 | 4.67 / 5.05 / 4.50 |
| c-amber | `#FFB454` | `#9A5A00` | 10.95 / 9.99 / 9.11 | 5.06 / 5.47 / 4.87 |
| c-pink | `#FF7AC6` | `#B8327F` | 8.14 / 7.43 / 6.77 | 5.11 / 5.53 / 4.91 |
| c-sky | `#5CC8FF` | `#0B6FA4` | 10.27 / 9.36 / 8.54 | 5.08 / 5.49 / 4.88 |
| c-slate | `#A7B3C6` | `#5A6678` | 9.11 / 8.31 / 7.58 | 5.38 / 5.82 / 5.18 |

Defaults: First Direct blue, Monzo coral, Plum violet. A new account takes the first unused colour.
Account colours mean the account and nothing else. Soft fills are the same colour at 14-16%.

## Type
System stack (SF Pro on Apple devices): native feel, no font download.
Tabular figures on every amount. Mono only for the sync code.

| Role | Size | Weight | Where |
|---|---|---|---|
| display | 30px (26px phone and short laptops) | 700 | Ring centre (free to spend) |
| pay | 32px (28px phone) | 700 | Pay input |
| amount | 24px (20px phone) | 650 | Transfer amounts |
| h2 | 17px | 650 | Card titles |
| body | 15px (16px in phone inputs, so iOS does not zoom) | 400-600 | Labels, inputs |
| small | 13px | 500-600 | Meta, ring label, breakdown |

## Spacing
4px base: 4, 8, 12, 16, 24, 32, 48. Card padding 24px desktop, 16px phone. Radius 16px cards, 10px inputs and buttons.

## Hierarchy
Hero: the split ring in the Plan card. Its centre holds Free to spend at display size.
Picture: the ring shows the whole pay, one slice per account plus green for spending.
The transfer rows under it are the legend: each has its account colour (tick ring or bank icon).
Status is colour (sync dot, short in red, ticked rows struck through).
Icons: Lucide, inline SVG sprite. 20px in rows and buttons, 16px in meta.

## Copy
Under 60 words on screen outside the data. Labels 3 words or fewer. No helper paragraphs.
Rows on phones carry no per-field labels: £ prefix, colour dots and aria-labels do the work.
On phones, transfer labels wrap rather than cut off.
Ring labels: "paid into {account}", "still to split", "free to spend", "short by", "All moved / payday sorted".
Empty states: heading up to 6 words, one button.

## Components
Buttons: 44px tall, radius 10px. Primary: accent fill. Secondary: border-strong edge. Ghost: none.
Inputs: 44px, surface-2 fill, 1px border-strong, £ prefix inside. Focus: 2px focus ring, 2px offset.
Account row: colour swatch (opens the 8-colour palette inline), name, "Pay in" and "Spending"
toggles (one account each, tinted with the account colour when on), remove. The last account cannot be removed.
Removing an account moves its items to the pay-in account, with Undo.
Account picker (Paid from, Goes to): native select with the account's colour dot.
Transfer row: tick (ring in the account colour, fills with a check) or bank icon for the pay-in
account, label, note, amount, chevron to the breakdown. Changing the pay clears the ticks (new month).
Remove: 44px icon button, danger on hover.
Toast: bottom centre, with Undo after a removal (5s).

## Motion
Engine: GSAP 3.12.5 from cdnjs (deferred). If it fails to load, a plain requestAnimationFrame
fallback runs the same eases. Every tween has a snap timer so a hidden tab never leaves numbers half way.

### Signature moment: the split ring (Showcase)
Plays on the first open of a browser session, when the pay is finished (Enter or leaving the box)
and differs from last time, or when the ring centre is tapped. Any edit mid-way skips to the end.
Storyboard (approved by Sam, 2026-12-09, as a playable demo):
1. Start, 0ms: pay lands as one full ring in the text colour. Centre rolls up to the pay, "paid into {account}". Rows wait at £0.00, faded.
2. Middle, about 1000ms: a comet tip races clockwise (power3.inOut, 1050ms) carving each account's slice;
   each slice pops (scale 1.07, 300ms) as the tip passes. £ sparks fly from it to that account's row,
   which counts up as they land (450ms). Centre counts down, "still to split".
3. End, about 2200ms: what is left turns green, "free to spend". Halo fades in.
Supporting effects (Sam asked for all six; the usual cap is four):
- Comet tip with a glowing trail in the colour of the slice it is carving.
- Money sparks (canvas, 14 per slice, 7 on phones).
- Rolling digits in the ring centre (each digit is a 0-9 strip, 220ms).
- Pull-out slices: tap a slice, it slides out 9 units, others dim to 25%, centre shows that account.
- Glow halo: blurred conic gradient of the slice colours behind the ring. Off on phones.
- Payday sorted: tick every transfer and the ring spins once (950ms) with a £ burst (48, 24 on phones).
Timing: the hero runs past the 800ms showcase guide (about 2.2s in total) because Sam approved it
in the demo. It plays once per payday, not on every edit.

### Everything else (craft rules)
Curves: enter `cubic-bezier(0.16, 1, 0.3, 1)`, move `cubic-bezier(0.4, 0, 0.2, 1)`,
spring `cubic-bezier(0.34, 1.25, 0.64, 1)`.
Edits morph the ring (340ms, power3.out), amounts tween (240ms) and the changed row tints (300ms).
Added rows fade and rise in (200ms). Removed rows fade and shrink to 0.97 (140ms), then Undo.
Press scales to 0.97, chevrons rotate, ticks fill with a small spring, Copy turns into "Copied".
Reduced motion: no sweep, sparks, spin or rolling digits. The finished ring appears at once; changes are instant or a 150ms fade.
Never: `transition: all`, fade-up on every card, loops that cannot stop, parallax, motion in setup beyond row enter and leave.

## Screens
### Main - one screen
Job: on payday, type what landed in the pay-in account and see exactly what to move where, then tick each transfer off.
Hero: the split ring, with the transfer rows as its legend.
Layout: 1440 - Pay top left, Plan sticky on the right, Setup under Pay. 390 - Pay, then the ring and
all transfers, then collapsed Setup, then Sync.
Words: under 60.

## Never
- Setup above the answer.
- Purple-to-blue gradients, glass, heavy shadows, emoji headings.
- A centred narrow column with empty sides at 1440.
- Grey-on-grey 13px everywhere, identical cards, text-only numbers.
- Helper paragraphs under fields.
- Green as an account colour (it means spending).
- Changing the localStorage keys, the sync code or the /state API from a design task. The state
  shape only changes with a `migrate()` step and a LEARNINGS entry.

## Accessibility
Every text pair 4.5:1 or better on every surface; control edges 3:1. Visible focus rings.
Touch targets 44px (palette swatches 36px). Inputs labelled (visible or aria-label).
Slices are focusable buttons with labels; a polite live region reads the plan after changes.
Respects reduced motion.
