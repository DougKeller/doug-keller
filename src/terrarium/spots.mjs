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

  return {
    rect,
    update(P, scale) {
      for (const el of spots) {
        const p = P[el.dataset.spot];
        const r = rect(p.hit ?? p, scale);
        const key = `${r.x}|${r.y}|${r.w}|${r.h}`;
        if (last.get(el) === key) continue;
        last.set(el, key);
        el.style.transform = `translate(${r.x}px, ${r.y}px)`;
        el.style.width = `${r.w}px`;
        el.style.height = `${r.h}px`;
        // Keep the name tag on screen: below the top edge, and clear of the sides.
        const mid = r.x + r.w / 2;
        el.dataset.tag = p.hit ? "below" : r.y < 56 ? "inside" : "above";
        el.dataset.side = mid < 90 ? "left" : mid > window.innerWidth - 90 ? "right" : "mid";
      }
    },
  };
}
