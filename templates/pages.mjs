// The plain pages: an article, and the signed-in directory. The terrarium (templates/terrarium.mjs) is the rest.
import { esc, page } from "./partials.mjs";

export const articleLink = (a, cls = "tap art") => `<a class="${cls}" href="/writing/${a.slug}/">${esc(a.title)}</a>`;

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
