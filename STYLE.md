# Style guide

This site argues for evidence over claims, one way to do each thing, and checks that can fail.
The design follows the same rules. Each section names the one way, and why.

## Principles

1. **One way per thing.** One link style, one display face for titles, one effect per job.
2. **Claims carry their proof.** A claim links to the article that argues it. An article opens with its claim and ends with where it came from.
3. **Rows, not prose.** Lists of things (claims, articles) are tables or lists, one item per row.
4. **Character, not noise.** Modern and a little retro. Motion is subtle, never shifts layout, reacts only on things you can click, and stops for reduced motion.

## The terrarium

The home page is a scene, not a document. Its rules:

- **No words in the scene.** A thing's name appears only while it is pointed at or focused. Panels carry the words.
- **Every clickable thing is a real link or button** laid over the canvas, at least 44px, named for screen readers. The canvas only draws.
- **One sign that a thing can be clicked:** a white one-pixel ring on hover and focus. Now and then one of them glints, as a hint.
- **Whole pixels.** The scene is drawn small and shown at a whole number of screen pixels per scene pixel. Borders, shadows and tags in the scene are sized in that unit (`--px`).
- **One set of sprite colours.** Sprites are drawn in day colours (`palette.mjs`). Night is a light map multiplied over the scene, with lamps, windows and fireflies punched through it.
- **Stepped, not smooth.** Day and night change in six steps; panels grow out of the thing clicked in six.
- **The address is the state.** The open panel is the path, so refresh, share and back all work.
- **Reduced motion stops the scene.** It still draws, lights and responds to clicks; nothing moves by itself.

## Colour

Both palettes were measured from my own photographs. The visitor picks one; Auto follows the system.

| Token | Kyoto (light) | Tokyo (dark) | Use |
| --- | --- | --- | --- |
| `--paper` | `#ebe5dc` | `#151415` | Page background |
| `--panel` | `#e2dbcf` | `#1f1c1f` | Claim box |
| `--ink` | `#201c1b` | `#e7dccb` | Body text, rules |
| `--muted` | `#5b5448` | `#b09d8b` | Secondary text, labels, numbers |
| `--rule` | `#cbc2b4` | `#3a3336` | Hairlines |
| `--signal` | `#a33a24` | `#e0607f` | Links, the article marker, panel and tag shadows, the reading-progress bar |
| `--tint` | `#a33a241f` | `#e0607f26` | Link hover and focus fill |
| `--shadow` | `#b7442e55` | `#d0496a66` | Title offset shadow |

In the tank the same vermilion is the door, the bridge, the pencil and the pagoda by day; the pink is the house's window by night.

Rules: outside the tank, the accent marks links, the article marker, panel shadows and the reading-progress bar, and nothing else.
All text meets WCAG AA (4.5:1). The lowest pair is accent on panel at 4.79:1. A hovered or focused link turns to ink on its tint (above 10:1).

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Page titles (`h1`) | Bricolage Grotesque, 800, 75% width | -0.01em tracking, hard offset shadow in `--shadow` |
| Logo, section heads (`h2`), panel titles, name tags | Pixelify Sans | Only at 1.25rem and up; ligatures off |
| Article section heads | Bricolage Grotesque, 700 | Article headings carry numbers, so they use the body face |
| Body, labels, numbers | Bricolage Grotesque | Digits always in the body face, tabular |
| Small labels | Body face, 0.8rem, uppercase, 0.08em tracking, `--muted` | |

## Components

- **Link:** accent text, 2px accent underline. On hover and focus a stepped tint wipes in behind it and the text turns ink. External links end in ↗; the household's own addresses (`*.doug-keller.com`) do not.
- **Article marker:** a small accent square before a link that opens an article.
- **Panel:** paper background, ink border and accent offset shadow in scene pixels, a sticky head with the thing's sprite, its name and a pixel cross to close. Opens from the thing clicked; Esc, the cross or a click on the scene closes it.
- **Name tag:** the thing's name in the pixel face on paper, shown above it on hover and focus.
- **Claims list:** number, claim, why it holds, argued in.
- **Writing row:** date and reading time, then title and one-line summary.
- **App row (directory):** the app's address, then its name and one-line summary. Same row as writing.
- **Sign in / Sign out:** the house in the tank; on other pages a plain link at the far end of the header, sharing the first row with the logo on phones.
- **Claim box:** panel background, 8px accent left border, "The claim" label.
- **Theme picker:** three radios (Auto, Kyoto, Tokyo) as one segmented control; the choice is bold with an accent underline. In the tank the stone lantern flips between Kyoto and Tokyo and sets the same radios, so the choice carries to every page.
- **Touch targets:** every link outside running text is at least 44px tall.

## Effects

Outside the tank, effects are CSS only. All are subtle, stepped (`steps()`) like a sprite unless noted, and off under `prefers-reduced-motion`.

| Effect | Where | Why |
| --- | --- | --- |
| Mosaic resolve | The tank, on load | The one opening moment: the picture draws in from big blocks |
| White ring and name tag | Clickable things in the tank | Shows what can be clicked, and what it is |
| Glint | One clickable thing every few seconds | A hint, for visitors who have not moved the pointer |
| Light map | The tank at night | Lamps, windows and fireflies light what is near them |
| Panel grows from its thing | Opening and closing a panel | Shows where the panel came from |
| Pixel-wipe link tint | Every link, hover and focus | Visible focus that fits the theme |
| Reading progress bar | Article pages | Scroll-driven animation, continuous; absent where unsupported |
| Cross-page fade | Between pages | View transitions, continuous; absent where unsupported |

Ambient life in the tank (sway, leaves, koi, fireflies, rain, drops on the glass) is scenery, not signalling: none of it carries information a visitor needs.

A new effect needs a job no existing one does. Two effects for one job is a second way.
