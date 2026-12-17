# Places

Each place is one file here (plus, if its pixel art is long, `<id>-sprites.mjs` beside it; no file
may pass 300 lines). The room, the tank, the ground with its soil layers, the crab's burrow, Doug,
the glass, hover rings, name tags, panels and travel are shared. A place supplies what stands in
the tank. `kyoto.mjs` is the worked example.

## What a place exports

```js
export default {
  id: "tokyo",            // must match its entry in templates/themes.mjs and NAMES in index.mjs
  night: 1,               // 0 day, 1 night, in between for dusk
  sprites: { name: rows },// pixel art as text: one character a pixel, "." clear. Letters are the
                          // keys of ../palette.mjs (PAL) plus this place's own `palette`.
  palette: { "1": "#22334a" }, // optional extra letters for this place's sprites (single characters not in PAL)
  fire: "#5f8891",        // optional: the daytime colour of "f" pixels (lamps, lit windows)
  surface: ["#b9b2a6", "#a39c90", "#8b857a"], // optional: light, mid, dark for the top of the ground (default is moss)
  decor: ["tuft", "fern", "flower", "mushroom"], // optional: small shared plants scattered on the ground; [] for none
  fx: { leaves: "about", flies: true },          // optional: leaves fall from that slot; fireflies at night
  slots: [{ id: "about", w: 40 }, { id: "lamp", w: 11, optional: true }, { id: "pond", pond: true }, ...],
  make(L, A, t) { return { back, statics, bright, lights, things, lit, update, draw }; },
};
```

**Slots** are what stands on the ground, left to right, each with its width in scene pixels. The
layout spaces them evenly and gives `L.at[id]` (left edge) and `L.w[id]`. An `optional` slot is
dropped when the window is narrow (then `L.at[id]` is undefined). One slot may be `pond: true`: it
becomes a pond with koi and a footbridge and takes the spare width (34 to 96). The narrowest phone
gives 146 pixels across: the widths of the slots that are not optional must add up to 136 or less
(a pond counts 34).

**`make(L, A, t)`** runs once for each window size.

- `L` is the layout: `L.inner` (`x0,x1,y0,y1`: the inside of the glass), `L.gy` (ground line),
  `L.ground(x)` (ground height at x; it undulates a pixel or two), `L.tallH` (ground to just under
  the lid: landscape about 100, a tall phone about 230), `L.win` (a rectangle on the back wall you
  may use for a window or a painting: `x,y,w,h`), `L.portrait`, `L.W`, `L.H`, `L.pond`.
- `A` holds the baked sprites as canvases: yours by name, and the shared ones.
- `t` is tools: `t.stand(img, x)` gives `{img, x, y}` standing on the ground; `t.px(g, colour, x, y, w, h)`;
  `t.rng(seed)` gives a repeatable random function (use it, not Math.random, for anything drawn
  once); `t.canvas(w, h)`; `t.fires(spriteName)` lists that sprite's "f" pixels; `t.tinted(img, colour)`;
  `t.PAL`.

It returns:

| Key | What |
| --- | --- |
| `back(g)` | Paints the scenery behind everything, inside the glass and above the ground: sky, far buildings, a window. Drawn once. Clipped to the glass. Draw it for any width and height; a tall phone has a lot of sky. |
| `statics` | `[{img, x, y}]`: things that never move and cannot be clicked. |
| `things(S)` | Called every frame. Must return `about`, `writing`, `signin`, `go1`, `go2`, each `{img, x, y}`. Options: `sway` (a number: sways like a plant), `tint` (`"moon"`, `"lamp"`, `"neon"`: lit a little at night; `"none"`: glows, never darkened), `w`/`h` with no `img` (a rectangle on the back wall, such as a window: it gets a frame when pointed at). `go1` and `go2` need `to: "<place id>"`. `hit: {x, y, w, h}` gives a small or moving thing a larger tap area (the ring still follows the picture). `icon` (a canvas, up to 24 by 16) is the picture for the panel header when the top of `img` would not read. `S.hover` is the id being pointed at and `S.time` the clock, for a hover animation; `S.hinting` is the id whose name is being shown as a hint on a touch screen (treat it like hover for anything that should hold still). |
| `bright` | `[{x, y, w, h}]`: rectangles that keep their own colours at night (a window onto elsewhere, a lit screen). |
| `lights` | `[{x, y, r, colour: [r, g, b]}]`: lamps. At night each lights the still scenery around it in three hard rings. Colour is what is added, so keep it low (a warm lamp is `[70, 46, 18]`, neon pink `[40, 10, 22]`). |
| `lit(g, S, P)` | Called at night after the dark is applied: paint what glows (lamp flames, lit windows, neon), at full colour. `P` has each thing's position. |
| `update(S, dt)`, `draw(g, S, T)` | Optional moving scenery (a passing train, a deer). `draw` runs each frame behind Doug, clipped to the glass; `T.ambient` is the night tint for `t.tinted(img, T.ambient)`. Keep per-frame work small: draw images and a few rectangles; never read pixels back. |

## The things, and what they stand for

No words in the scene: nothing a visitor can read. A sign may carry marks that suggest writing.

- `about` opens Experience. Something tall with four parts or tiers, one for each place on the timeline.
- `writing` opens Writing. Something to do with paper, print or script.
- `signin` is the door to the household's private apps: a door, gate or entrance.
- `go1`, `go2` lead to other places. Each should read as a way through (a window, a painting, an alley,
  a train) and should show where it leads, with that place's emblem: Kyoto bamboo and a vermilion torii,
  Nara a deer, Tokyo pink neon, Hakone a mountain with a gondola or the red train, Kanazawa dark lattice
  and a red-and-white paper lantern, Osaka a yellow billboard with a red disc.
- The ways out form a ring, so every way out has a way back: Tokyo, Hakone, Kanazawa, Kyoto, Nara,
  Osaka, and round to Tokyo.
- A framed picture always means a way out. Writing is never a frame on legs: it shows lines of text
  (open pages, ruled sheets, spines).
- Every `signin` has the same mark: a vermilion door (`r`/`R`) with one brass knob pixel (`y`).
- Nothing that cannot be clicked may be brighter, more saturated or livelier than the things that can.
- The crab's burrow (How I build) and Doug are added for you.
