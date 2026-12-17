// The three panels (writing, how I build, experience). Which one is open is the page's address,
// so a refresh, a shared link and the back button all land on the same view.
const ROUTES = { "/writing/": "writing", "/how-i-build/": "build", "/about/": "about" };
const PATHS = Object.fromEntries(Object.entries(ROUTES).map(([path, id]) => [id, path]));
const still = matchMedia("(prefers-reduced-motion: reduce)");

export function bindPanels({ nav, originOf }) {
  const sheets = Object.fromEntries([...document.querySelectorAll(".sheet")].map((el) => [el.dataset.sheet, el]));
  const baseTitle = document.body.dataset.title;
  let open = null;

  // The panel grows out of the thing that was clicked: its starting shape is that thing's rectangle.
  function setOrigin(sheet, id) {
    const from = originOf(id), to = sheet.getBoundingClientRect();
    const inset = [from.y - to.top, to.right - (from.x + from.w), to.bottom - (from.y + from.h), from.x - to.left];
    sheet.style.setProperty("--from", inset.map((v) => `${Math.max(0, Math.round(v))}px`).join(" "));
  }

  function show(id, animate) {
    if (open === id) return;
    if (open) hide(false);
    const sheet = sheets[id];
    if (!sheet) throw new Error(`no panel named "${id}"`);
    open = id;
    document.body.dataset.open = id;
    sheet.classList.remove("closing");
    sheet.classList.add("open");
    sheet.scrollTop = 0;
    setOrigin(sheet, id);
    sheet.classList.toggle("grow", animate && !still.matches);
    nav.inert = true;
    document.title = `${sheet.querySelector(".sheet-title").textContent} · ${baseTitle}`;
    sheet.querySelector(".sheet-title").focus({ preventScroll: true });
  }

  function hide(animate) {
    if (!open) return;
    const id = open, sheet = sheets[id];
    open = null;
    delete document.body.dataset.open;
    nav.inert = false;
    document.title = baseTitle;
    sheet.classList.remove("grow");
    if (animate && !still.matches) {
      setOrigin(sheet, id);
      sheet.classList.add("closing");
      sheet.addEventListener("animationend", () => { if (open !== id) sheet.classList.remove("open", "closing"); }, { once: true });
    } else {
      sheet.classList.remove("open", "closing");
    }
    nav.querySelector(`[data-spot="${id}"]`)?.focus({ preventScroll: true });
  }

  const go = (id) => {
    history.pushState(null, "", id ? PATHS[id] : "/");
    if (id) show(id, true); else hide(true);
  };

  addEventListener("popstate", () => {
    const id = ROUTES[location.pathname] ?? null;
    if (id) show(id, true); else hide(true);
  });
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const path = link.getAttribute("href");
    if (ROUTES[path]) { e.preventDefault(); go(ROUTES[path]); }
    else if (path === "/" && open) { e.preventDefault(); go(null); }
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && open) go(null); });

  const first = ROUTES[location.pathname];
  if (first) show(first, false);
  return { isOpen: () => open !== null, close: () => go(null) };
}
