// The terrarium: one page served at four addresses. Each address is the same scene with a different
// panel open (or none). The panels are ordinary HTML, so they read fine with scripts off.
import { articleLink } from "./pages.mjs";
import { DIRECTORY, esc, head, THEME_SCRIPT, themePicker } from "./partials.mjs";

// Every clickable thing in the scene, in tab order. The label is its name for screen readers and the tag shown on hover.
const SPOTS = [
  { id: "doug", label: "Doug Keller" },
  { id: "about", label: "Experience", href: "/about/" },
  { id: "build", label: "How I build", href: "/how-i-build/" },
  { id: "writing", label: "Writing", href: "/writing/" },
  { id: "signin", label: "Sign in", href: `${DIRECTORY}/` },
  // The two ways out of a place. The script names each for where it leads.
  { id: "go1", label: "Travel" },
  { id: "go2", label: "Travel" },
];

export const VIEWS = {
  home: { path: "/", title: "Doug Keller", description: "Doug Keller designs the platforms AI agents run on, and the checks that prove whether they work." },
  writing: { path: "/writing/", title: "Writing", description: "Essays by Doug Keller on engineering with AI agents." },
  build: { path: "/how-i-build/", title: "How I build", description: "The rules Doug Keller reviews against, each linked to the article that argues it." },
  about: { path: "/about/", title: "Experience", description: "Where Doug Keller has worked and what he does now." },
};

const spot = (s) => {
  const inner = `<span class="tag" aria-hidden="true">${esc(s.label)}</span>`;
  return s.href
    ? `<a class="spot" data-spot="${s.id}" href="${s.href}" aria-label="${esc(s.label)}">${inner}</a>`
    : `<button class="spot" data-spot="${s.id}" type="button" aria-label="${esc(s.label)}">${inner}</button>`;
};

const sheet = (id, icon, open, body) => `<section class="sheet${open === id ? " open" : ""}" data-sheet="${id}" aria-labelledby="h-${id}">
  <header class="sheet-head"><canvas data-icon="${icon}" aria-hidden="true"></canvas><h2 class="sheet-title" id="h-${id}" tabindex="-1">${VIEWS[id].title}</h2><a class="close" href="/" aria-label="Close"></a></header>
${body}
</section>`;

export function terrarium({ view, articles, claims, bySlug }) {
  const v = VIEWS[view];
  const open = view === "home" ? null : view;
  const posts = articles.map((a) =>
    `<li><span class="when"><time datetime="${a.date}">${a.date}</time> · ${a.minutes} min</span><div><a class="tap" href="/writing/${a.slug}/">${esc(a.title)}</a><p>${esc(a.summary)}</p></div></li>`).join("\n");
  const rules = claims.map((c) =>
    `<li><div><h3>${esc(c.claim)}</h3><p>${esc(c.why)}</p>${articleLink(bySlug[c.article])}</div></li>`).join("\n");
  return `<!doctype html>
<html lang="en">
${head({ ...v, extra: `  <link rel="stylesheet" href="/terrarium.css">\n  <script>document.documentElement.classList.add("js")</script>\n  <script type="module" src="/terrarium.js"></script>\n` })}
<body class="terrarium" data-title="Doug Keller"${open ? ` data-open="${open}"` : ""}>
<header class="wrap bar plain"><span class="home">Doug Keller</span><div class="bar-right">${themePicker()}</div><a class="tap account" href="${DIRECTORY}/">Sign in</a></header>
<div id="stage">
  <canvas id="world" aria-hidden="true"></canvas>
  <nav id="spots" aria-label="Site">${SPOTS.map(spot).join("")}</nav>
</div>
<main id="main">
<h1 class="sr-only">Doug Keller</h1>
${sheet("writing", "writing", open, `  <p class="lede">Essays on engineering with AI agents: checks, proof, and how teams change. Newest first. Also as a <a href="/feed.xml">feed</a>.</p>
  <ul class="posts">${posts}</ul>`)}
${sheet("build", "build", open, `  <p class="lede">The rules I review against, in my own work and in the agents I run. Each links to the article that makes the case for it.</p>
  <ol class="claims">${rules}</ol>`)}
${sheet("about", "about", open, `  <p class="lede">I design the platforms AI agents run on, and the checks that prove whether they work.</p>
  <p>I started as a full-stack engineer and team lead, mostly in Ruby on Rails and Angular, and I still like owning a problem from the database to the pixel.</p>
  <p>Today I lead architecture for an AI agent platform and software factory. I reach for Rust first, keep services small, and would rather measure something than argue about it.</p>
  <ol class="timeline">
    <li><span class="when">Now</span><div><h3>SonderMind</h3><p>Lead architect of the shared AI agent platform and AI software factory.</p></div></li>
    <li><span class="when">From 2019</span><div><h3>Top Echelon Software</h3><p>Software engineer and team lead. Led development of Big Biller, applicant-tracking software for independent recruiting firms.</p></div></li>
    <li><span class="when">2015 to 2019</span><div><h3>Patriot Software</h3><p>Intern, then software engineer and team lead on Big Biller.</p></div></li>
    <li><span class="when">2013 to 2017</span><div><h3>The University of Akron</h3><p>Bachelor of Science in computer science with a minor in mathematics, summa cum laude.</p></div></li>
  </ol>
  <p class="elsewhere"><a class="tap" href="https://www.linkedin.com/in/doug-keller/" rel="me noopener">LinkedIn</a> <a class="tap" href="https://github.com/DougKeller" rel="me noopener">GitHub</a></p>`)}
</main>
${THEME_SCRIPT}
</body>
</html>
`;
}
