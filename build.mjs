// Builds dist/ from site/, articles/ and src/: copies static files, bundles the terrarium's script,
// and renders every page from templates/.
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { build as bundle } from "esbuild";
import { Marked } from "marked";
import YAML from "yaml";
import { esc, minutes } from "./templates/partials.mjs";
import { article, directory } from "./templates/pages.mjs";
import { terrarium, VIEWS } from "./templates/terrarium.mjs";
import { themeCss, THEMES } from "./templates/themes.mjs";

const REQUIRED = ["title", "summary", "date", "source"];

await rm("dist", { recursive: true, force: true });
await rm("dist-directory", { recursive: true, force: true });
await cp("site", "dist", { recursive: true, filter: (src) => !src.endsWith(".yaml") });

// Themes: the stylesheet gets one set of colours for each place, and every place in the terrarium
// must have a theme (and the other way round).
await writeFile("dist/styles.css", (await readFile("site/styles.css", "utf8")) + themeCss());
const placeIds = (await readdir("src/terrarium/scenes")).filter((f) => f.endsWith(".mjs") && f !== "index.mjs" && !f.endsWith("-sprites.mjs")).map((f) => f.replace(".mjs", "")).sort();
const themeIds = THEMES.map((t) => t.id).sort();
for (const id of placeIds) if (!themeIds.includes(id)) throw new Error(`the place "${id}" has no theme in templates/themes.mjs`);

// The terrarium's script: one file, so its address can carry a hash like the stylesheets do.
await bundle({ entryPoints: ["src/terrarium/main.mjs"], bundle: true, minify: true, format: "esm", target: "es2022", outfile: "dist/terrarium.js" });

// Articles: front matter is required, and every heading gets a stable id for the sections list.
const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const articles = [];
for (const file of (await readdir("articles")).filter((f) => f.endsWith(".md")).sort()) {
  const text = await readFile(`articles/${file}`, "utf8");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file} has no front matter`);
  const fm = YAML.parse(m[1]);
  for (const key of REQUIRED) if (!fm[key]) throw new Error(`${file} is missing front matter "${key}"`);
  const headings = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${inner}</h${depth}>\n`;
        const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
        const id = slugify(text);
        headings.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const ext = /^https?:/.test(href) ? ' rel="noopener"' : "";
        return `<a href="${href}"${title ? ` title="${title}"` : ""}${ext}>${inner}</a>`;
      },
    },
  });
  const html = await md.parse(m[2]);
  articles.push({ slug: file.replace(/\.md$/, ""), ...fm, date: String(fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : fm.date), html, headings, minutes: minutes(m[2]) });
}
articles.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));

// Every internal /writing/ link must point at an article that exists.
for (const a of articles) {
  for (const [, slug] of a.html.matchAll(/href="\/writing\/([^/"]+)\/"/g)) {
    if (!bySlug[slug]) throw new Error(`${a.slug} links to a missing article: ${slug}`);
  }
}

const claims = YAML.parse(await readFile("site/claims.yaml", "utf8"));
for (const c of claims) if (!bySlug[c.article]) throw new Error(`claims.yaml names a missing article: ${c.article}`);

// Pages
const write = async (path, html) => {
  await mkdir(`dist${path}`, { recursive: true });
  await writeFile(`dist${path}index.html`, html);
};
for (const [view, v] of Object.entries(VIEWS)) await write(v.path, terrarium({ view, articles, claims, bySlug }));
for (const [i, a] of articles.entries()) {
  await write(`/writing/${a.slug}/`, article({ a, newer: articles[i - 1], older: articles[i + 1] }));
}

// The signed-in directory goes in its own folder with its own copy of the static files, so the
// public address never serves it. It lists apps from site/apps.yaml.
const apps = YAML.parse(await readFile("site/apps.yaml", "utf8"));
for (const a of apps) for (const key of ["name", "host", "summary"]) if (!a[key]) throw new Error(`apps.yaml: an app is missing "${key}"`);
await cp("site", "dist-directory", { recursive: true, filter: (src) => !src.endsWith(".yaml") && !src.endsWith("robots.txt") });
await writeFile("dist-directory/styles.css", await readFile("dist/styles.css"));
await writeFile("dist-directory/index.html", directory({ apps }));

// Atom feed
const updated = `${articles[0].date}T00:00:00Z`;
const entries = articles.map((a) => `  <entry>
    <title>${esc(a.title)}</title>
    <link href="https://doug-keller.com/writing/${a.slug}/"/>
    <id>https://doug-keller.com/writing/${a.slug}/</id>
    <updated>${a.date}T00:00:00Z</updated>
    <summary>${esc(a.summary)}</summary>
    <content type="html">${esc(a.html)}</content>
  </entry>`).join("\n");
await writeFile("dist/feed.xml", `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Doug Keller: Writing</title>
  <link href="https://doug-keller.com/writing/"/>
  <link rel="self" href="https://doug-keller.com/feed.xml"/>
  <id>https://doug-keller.com/writing/</id>
  <updated>${updated}</updated>
  <author><name>Doug Keller</name></author>
${entries}
</feed>
`);

// The address of each stylesheet and script carries a hash of its contents, so a cached copy is never stale.
const pages = [...Object.values(VIEWS).map((v) => `dist${v.path}index.html`), "dist/404.html", ...articles.map((a) => `dist/writing/${a.slug}/index.html`), "dist-directory/index.html", "dist-directory/404.html"];
const hashed = {};
for (const file of ["styles.css", "terrarium.css", "terrarium.js"]) hashed[file] = createHash("sha256").update(await readFile(`dist/${file}`)).digest("hex").slice(0, 10);
for (const p of pages) {
  let text = await readFile(p, "utf8");
  if (!text.includes('href="/styles.css"')) throw new Error(`${p} does not link the stylesheet`);
  for (const [file, hash] of Object.entries(hashed)) text = text.replaceAll(`"/${file}"`, `"/${file}?v=${hash}"`);
  await writeFile(p, text);
}
console.log(`built dist/ and dist-directory/: ${articles.length} articles, ${claims.length} claims, ${apps.length} apps, ${pages.length} pages`);
