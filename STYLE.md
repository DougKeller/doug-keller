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
- **One sign that a thing can be clicked:** a white one-pixel ring on hover and focus. As a hint, each thing in turn glints (the two ways out first); on a touch screen it also shows its ring and name for a moment. A tap on empty glass rings them all.
- **Whole pixels.** The scene is drawn small and shown at a whole number of screen pixels per scene pixel. Borders, shadows and tags in the scene are sized in that unit (`--px`).
- **Six places, one set of roles.** Every place has something tall in four parts (Experience), lines of text (Writing), a vermilion door with a brass knob (Sign in) and two ways out (a window, painting, alley, train or gate), each showing the emblem of the place it leads to. A framed picture always means a way out. The crab and the figure are the same everywhere.
- **Nothing that cannot be clicked outshines what can.** Scenery is paler, dimmer and slower than the seven things.
- **Travel is a cut, not a fade.** The picture closes in on the way out in five steps while it breaks into blocks, then the new place resolves out of blocks.
- **Sprites are drawn in day colours.** Night is a light map multiplied over the still scenery once per night level, with each place's lamps, windows and signs lit on top.
- **Stepped, not smooth.** Day and night change in six steps; panels grow out of the thing clicked in six.
- **The address is the state.** The open panel is the path, so refresh, share and back all work.
- **Reduced motion stops the scene.** It still draws, lights and responds to clicks; nothing moves by itself.

## Colour

There is one theme for each place, in `templates/themes.mjs`. Its colours come from that place's mood
board: the ones that set it apart from the rest of the trip. The visitor picks one by travelling in the
tank or with the picker on other pages; Auto is Kyoto by day and Tokyo by night.

| Place | | `--paper` | `--panel` | `--ink` | `--muted` | `--rule` | `--signal` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kyoto | light | `#ebe5dc` | `#e2dbcf` | `#201c1b` | `#5b5448` | `#cbc2b4` | `#a33a24` |
| Tokyo | dark | `#151415` | `#1f1c1f` | `#e7dccb` | `#b09d8b` | `#3a3336` | `#e0607f` |
| Kanazawa | light | `#e7e9e6` | `#dcdfda` | `#1f2320` | `#515a50` | `#c3c9c1` | `#01548b` |
| Hakone | dark | `#1d1a19` | `#28231f` | `#e6ded2` | `#b0a08e` | `#40372f` | `#b0c8e6` |
| Nara | light | `#f0ebe4` | `#e6dfd6` | `#2a2422` | `#5d544e` | `#d1c6bb` | `#2a5cab` |
| Osaka | dark | `#1a1717` | `#251f1e` | `#ecdfd0` | `#b5a08f` | `#3d3230` | `#f0b23c` |

`--paper` is the page, `--panel` the claim box, `--ink` body text and rules, `--muted` secondary text,
`--rule` hairlines, and `--signal` the accent: links, the article marker, panel and tag shadows and the
reading-progress bar. `--tint` (link hover fill) and `--shadow` (title offset shadow) are the accent at
15% and 33%.

Rules: outside the tank, the accent marks links, the article marker, panel shadows and the reading-progress bar, and nothing else.
All text meets WCAG AA (4.5:1) in every theme; the build fails otherwise. A hovered or focused link turns to ink on its tint (above 10:1).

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
- **Theme picker:** seven radios (Auto and the six places) as one segmented control, each with a swatch of its paper and accent; the choice is bold with an accent underline. On a phone only the chosen one shows its name. Travelling in the tank sets the same radios, so the choice carries to every page.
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
