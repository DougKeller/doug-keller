// The links and buttons that sit, invisible, over the things in the scene. They are real elements,
// so the keyboard, screen readers and the browser's own link behaviour all work; the canvas only draws.
const MIN_TAP = 44;

export function bindSpots(nav, setHover) {
  const spots = [...nav.querySelectorAll("[data-spot]")];
  const last = new Map();
  for (const el of spots) {
    const id = el.dataset.spot;
    el.addEventListener("pointerenter", () => setHover(id));
    el.addEventListener("pointerleave", () => setHover(document.activeElement?.dataset?.spot ?? null));
    el.addEventListener("focus", () => setHover(id));
    el.addEventListener("blur", () => setHover(null));
  }

  // The rectangle of a thing in screen pixels, grown to a comfortable tap size.
  const rect = (p, scale) => {
    const w = Math.max(p.w * scale, MIN_TAP), h = Math.max(p.h * scale, MIN_TAP);
    return { x: p.x * scale - (w - p.w * scale) / 2, y: p.y * scale - (h - p.h * scale) / 2, w, h };
  };

  // Where two tap areas would overlap side by side, each stops halfway between the two things,
  // so a tap goes to the nearer one instead of to whichever comes later in the page.
  const share = (items) => {
    const row = items.filter((i) => !i.p.hit && i.id !== "doug").sort((a, b) => a.r.x - b.r.x);
    for (let n = 0; n + 1 < row.length; n++) {
      const a = row[n], b = row[n + 1];
      const overlapY = a.r.y < b.r.y + b.r.h && b.r.y < a.r.y + a.r.h;
      if (!overlapY || a.r.x + a.r.w <= b.r.x) continue;
      const mid = ((a.p.x + a.p.w) * a.scale + b.p.x * b.scale) / 2;
      a.r.w = mid - a.r.x;
      b.r.w = b.r.x + b.r.w - mid;
      b.r.x = mid;
    }
  };

  return {
    rect,
    update(P, scale, top) {
      const items = spots.map((el) => ({ el, id: el.dataset.spot, p: P[el.dataset.spot], scale, r: rect(P[el.dataset.spot].hit ?? P[el.dataset.spot], scale) }));
      share(items);
      for (const { el, p, r } of items) {
        const key = `${r.x}|${r.y}|${r.w}|${r.h}`;
        if (last.get(el) === key) continue;
        last.set(el, key);
        el.style.transform = `translate(${r.x}px, ${r.y}px)`;
        el.style.width = `${r.w}px`;
        el.style.height = `${r.h}px`;
        // Keep the name tag on screen: below the tank's lid, and clear of the sides.
        const mid = r.x + r.w / 2;
        el.dataset.tag = p.frame ? "below" : r.y < 56 ? "inside" : "above";
        el.style.setProperty("--tag-top", `${Math.max(0, top * scale - r.y)}px`);
        el.dataset.side = mid < 90 ? "left" : mid > window.innerWidth - 90 ? "right" : "mid";
      }
    },
  };
}
