# Style guide

This site argues for evidence over claims, one way to do each thing, and checks that can fail.
The design follows the same rules. Each section names the one way, and why.

## Principles

1. **One way per thing.** One link style, one display face for titles, one effect per job.
2. **Claims carry their proof.** A claim links to the article that argues it. An article opens with its claim and ends with where it came from.
3. **Rows, not prose.** Lists of things (claims, articles) are tables or lists, one item per row.
4. **Character, not noise.** Modern and a little retro. Motion is subtle, never shifts layout, reacts only on things you can click, and stops for reduced motion.

## Colour

Both palettes were measured from my own photographs. The visitor picks one; Auto follows the system.

| Token | Kyoto (light) | Tokyo (dark) | Use |
| --- | --- | --- | --- |
| `--paper` | `#ebe5dc` | `#151415` | Page background |
| `--panel` | `#e2dbcf` | `#1f1c1f` | Claim box |
| `--ink` | `#201c1b` | `#e7dccb` | Body text, rules |
| `--muted` | `#5b5448` | `#b09d8b` | Secondary text, labels, numbers |
| `--rule` | `#cbc2b4` | `#3a3336` | Hairlines |
| `--signal` | `#a33a24` | `#e0607f` | Links, the article marker, the photo block, the reading-progress bar |
| `--tint` | `#a33a241f` | `#e0607f26` | Link hover and focus fill |
| `--shadow` | `#b7442e55` | `#d0496a66` | Title offset shadow |

Rules: the accent marks links, the article marker, the photo block and the reading-progress bar, and nothing else.
All text meets WCAG AA (4.5:1). The lowest pair is accent on panel at 4.79:1. A hovered or focused link turns to ink on its tint (above 10:1).

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Page titles (`h1`) | Bricolage Grotesque, 800, 75% width | -0.01em tracking, hard offset shadow in `--shadow` |
| Logo, section heads (`h2`) | Pixelify Sans | Only at 1.25rem and up; ligatures off |
| Article section heads | Bricolage Grotesque, 700 | Article headings carry numbers, so they use the body face |
| Body, labels, numbers | Bricolage Grotesque | Digits always in the body face, tabular |
| Small labels | Body face, 0.8rem, uppercase, 0.08em tracking, `--muted` | |

## Components

- **Link:** accent text, 2px accent underline. On hover and focus a stepped tint wipes in behind it and the text turns ink. External links end in ↗; the household's own addresses (`*.doug-keller.com`) do not.
- **Article marker:** a small accent square before a link that opens an article.
- **Claims ledger:** number, claim, why it holds, argued in. On phones: claim, reason, link stacked.
- **Writing row:** date and reading time, then title and one-line summary.
- **App row (directory):** the app's address, then its name and one-line summary. Same row as writing.
- **Sign in / Sign out:** a plain link at the far end of the header; on phones it shares the first row with the logo.
- **Claim box:** panel background, 8px accent left border, "The claim" label.
- **Theme picker:** three radios (Auto, Kyoto, Tokyo) as one segmented control; the choice is bold with an accent underline. The only JavaScript on the site remembers it.
- **Touch targets:** every link outside running text is at least 44px tall.

## Effects

All are CSS only, subtle, and off under `prefers-reduced-motion`. Load and hover effects are stepped (`steps()`), like a sprite. The progress bar and the page fade are continuous.

| Effect | Where | Why |
| --- | --- | --- |
| Block cursor blink | End of the hero line, in `--muted` | Carried over from the previous site; blinks four times, then rests |
| Title shadow steps in | Hero name, on load | Retro note without a pixel face |
| Scanlines on the photo | Hero photo | Ties the photo to the screen era |
| Pixel-wipe link tint | Every link, hover and focus | Visible focus that fits the theme |
| Reading progress bar | Article pages | Scroll-driven animation; absent where unsupported |
| Cross-page fade | Between pages | View transitions; absent where unsupported |

A new effect needs a job no existing one does. Two effects for one job is a second way.
