// The page kinds: home, How I build, the writing index, an article, and the signed-in directory.
import { esc, page } from "./partials.mjs";

const articleLink = (a, cls = "tap art") => `<a class="${cls}" href="/writing/${a.slug}/">${esc(a.title)}</a>`;
const postRow = (a) =>
  `<li><span class="when"><time datetime="${a.date}">${a.date}</time> · ${a.minutes} min</span><div><a class="tap" href="/writing/${a.slug}/">${esc(a.title)}</a><p>${esc(a.summary)}</p></div></li>`;

export function home({ articles, claims, hero }) {
  const latest = articles[0];
  const body = `<main id="main">
<section class="wrap hero">
  <div><h1>Doug Keller</h1>
    <p class="role">I design the platforms AI agents run on, and the checks that prove whether they work.<span class="cursor" aria-hidden="true"></span></p>
    <p class="latest"><span class="label">Latest</span><br>${articleLink(latest)}</p></div>
  <picture class="shot">
    ${hero}
  </picture>
</section>
<div class="wrap">
  <section class="sec" aria-labelledby="p-h">
    <div class="sec-head"><h2 id="p-h">How I build</h2><span class="sum">${claims.length} claims, each argued in full</span></div>
    <div class="teaser"><ol>${claims.map((c) => `<li>${esc(c.claim)}</li>`).join("")}</ol><a class="tap art" href="/how-i-build/">Read why each one holds</a></div>
  </section>
  <section class="sec" id="writing" aria-labelledby="w-h">
    <div class="sec-head"><h2 id="w-h">Writing</h2><span class="sum">${articles.length} articles, newest first</span></div>
    <ul class="posts">${articles.slice(0, 5).map(postRow).join("\n")}</ul>
    <p><a class="tap" href="/writing/">All ${articles.length} articles →</a></p>
  </section>
  <section class="sec" id="about" aria-labelledby="a-h">
    <div class="sec-head"><h2 id="a-h">About</h2></div>
    <div class="about">
      <div>
        <p>I started as a full-stack engineer and team lead, mostly in Ruby on Rails and Angular, and I still like owning a problem from the database to the pixel.</p>
        <p>Today I lead architecture for an AI agent platform and software factory. I reach for Rust first, keep services small, and would rather measure something than argue about it.</p>
        <ol class="timeline">
          <li><span class="when">Now</span><div><h3>SonderMind</h3><p>Lead architect of the shared AI agent platform and AI software factory.</p></div></li>
          <li><span class="when">From 2019</span><div><h3>Top Echelon Software</h3><p>Software engineer and team lead. Led development of Big Biller, applicant-tracking software for independent recruiting firms.</p></div></li>
          <li><span class="when">2015 to 2019</span><div><h3>Patriot Software</h3><p>Intern, then software engineer and team lead on Big Biller.</p></div></li>
          <li><span class="when">2013 to 2017</span><div><h3>The University of Akron</h3><p>Bachelor of Science in computer science with a minor in mathematics, summa cum laude.</p></div></li>
        </ol>
      </div>
      <dl><dt class="label">Now</dt><dd>Lead architect, AI agent platform</dd><dt class="label">Elsewhere</dt><dd><a class="tap" href="https://www.linkedin.com/in/doug-keller/" rel="me noopener">LinkedIn</a> · <a class="tap" href="https://github.com/DougKeller" rel="me noopener">GitHub</a></dd></dl>
    </div>
  </section>
</div>
</main>`;
  return page({ title: "Doug Keller", description: "Doug Keller designs the platforms AI agents run on, and the checks that prove whether they work.", path: "/", current: "Home", body });
}

export function howIBuild({ claims, bySlug }) {
  const rows = claims.map((c, i) => {
    const a = bySlug[c.article];
    return `<tr><td class="n">${String(i + 1).padStart(2, "0")}</td><td class="claim">${esc(c.claim)}</td><td class="why">${esc(c.why)}</td><td class="proof">${articleLink(a)}</td></tr>`;
  }).join("\n");
  const body = `<main id="main" class="wrap"><div class="page-intro"><h1>How I build</h1><p>The rules I review against, in my own work and in the agents I run. Each claim links to the article that makes the case for it.</p></div>
<section class="sec" aria-label="Claims"><table class="ledger">
<thead><tr><th class="n label">#</th><th class="claim label">Claim</th><th class="label">Why it holds</th><th class="proof label">Argued in</th></tr></thead>
<tbody>
${rows}
</tbody></table></section></main>`;
  return page({ title: "How I build", description: "The rules Doug Keller reviews against, each linked to the article that argues it.", path: "/how-i-build/", current: "How I build", body });
}

export function writingIndex({ articles }) {
  const body = `<main id="main" class="wrap"><div class="page-intro"><h1>Writing</h1><p>Essays on engineering with AI agents: checks, proof, and how teams change. Newest first. Also as a <a href="/feed.xml">feed</a>.</p></div>
<section class="sec" aria-label="Articles"><ul class="posts">${articles.map(postRow).join("\n")}</ul></section></main>`;
  return page({ title: "Writing", description: "Essays by Doug Keller on engineering with AI agents.", path: "/writing/", current: "Writing", body });
}

export function article({ a, older, newer }) {
  const toc = a.headings.length
    ? `<nav class="toc" aria-label="Sections"><span class="label">Sections</span><ol>${a.headings.map((h) => `<li><a class="tap" href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ol></nav>`
    : `<div></div>`;
  const nav = (label, x) => (x ? `<div><span class="label">${label}</span><br>${articleLink(x)}</div>` : `<div></div>`);
  const body = `<main id="main" class="wrap article">
  ${toc}
  <article>
    <h1>${esc(a.title)}</h1>
    <p class="byline"><time datetime="${a.date}">${a.date}</time> · ${a.minutes} min read</p>
    <div class="claimbox"><span class="label">The claim</span><p>${esc(a.summary)}</p></div>
    <div class="body">
${a.html}
    </div>
    <div class="lineage"><span class="label">Where this came from</span><p>${esc(a.source)}</p></div>
    <nav class="next" aria-label="More articles">${nav("Older", older)}${nav("Newer", newer)}</nav>
  </article>
</main>`;
  return page({ title: a.title, description: a.summary, path: `/writing/${a.slug}/`, current: "Writing", body, bodyStart: '<div class="progress" aria-hidden="true"></div>\n' });
}

// The landing page after sign-in: one row per app behind the gate. Built into its own folder.
export function directory({ apps }) {
  const row = (a) =>
    `<li><span class="when">${esc(a.host)}</span><div><a class="tap" href="https://${esc(a.host)}/">${esc(a.name)}</a><p>${esc(a.summary)}</p></div></li>`;
  const body = `<main id="main" class="wrap"><div class="page-intro"><h1>Directory</h1><p>The household's apps. You are signed in, so each one opens without asking again.</p></div>
<section class="sec" aria-label="Apps"><ul class="posts apps">${apps.map(row).join("\n")}</ul></section></main>`;
  return page({ title: "Directory", description: "The household's apps, behind the sign-in.", path: "/", body, directory: true });
}
