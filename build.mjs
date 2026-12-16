// Builds dist/ from site/, articles/ and assets/photos/: copies static files, writes resized AVIF/WebP/JPEG
// photos with all embedded metadata (camera, date, GPS) removed, and renders every page from templates/.
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { Marked } from "marked";
import sharp from "sharp";
import YAML from "yaml";
import { esc, minutes } from "./templates/partials.mjs";
import { article, directory, home, howIBuild, writingIndex } from "./templates/pages.mjs";

const WIDTHS = [480, 800, 1280];
const PHOTOS = { bamboo: "assets/photos/bamboo.jpg" };
const FORMATS = [
  ["avif", (s) => s.avif({ quality: 50, effort: 4 })],
  ["webp", (s) => s.webp({ quality: 74 })],
  ["jpg", (s) => s.jpeg({ quality: 78, mozjpeg: true })],
];
const REQUIRED = ["title", "summary", "date", "source"];

await rm("dist", { recursive: true, force: true });
await rm("dist-directory", { recursive: true, force: true });
await mkdir("dist/photos", { recursive: true });
await cp("site", "dist", { recursive: true, filter: (src) => !src.endsWith(".yaml") });

// Photos
const built = {};
for (const [name, src] of Object.entries(PHOTOS)) {
  const meta = await sharp(src).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  built[name] = { widths, ratio: meta.height / meta.width };
  for (const w of widths) {
    for (const [ext, encode] of FORMATS) {
      // sharp drops EXIF, GPS and ICC metadata unless asked to keep it; rotate() bakes in orientation first.
      await encode(sharp(src).rotate().resize({ width: w })).toFile(`dist/photos/${name}-${w}.${ext}`);
    }
  }
}
const srcset = (name, ext) => built[name].widths.map((w) => `/photos/${name}-${w}.${ext} ${w}w`).join(", ");
function picture(name, sizes, alt) {
  const { widths, ratio } = built[name];
  const w = widths.at(-1);
  return [
    `<source type="image/avif" srcset="${srcset(name, "avif")}" sizes="${sizes}">`,
    `<source type="image/webp" srcset="${srcset(name, "webp")}" sizes="${sizes}">`,
    `<img src="/photos/${name}-${w}.jpg" srcset="${srcset(name, "jpg")}" sizes="${sizes}" width="${w}" height="${Math.round(w * ratio)}" alt="${esc(alt)}" loading="eager" fetchpriority="high">`,
  ].join("\n    ");
}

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
await write("/", home({ articles, claims, hero: picture("bamboo", "(min-width: 44rem) 38vw, 100vw", "Doug in a rain jacket and backpack, seen in profile, looking up into a tall bamboo grove.") }));
await write("/how-i-build/", howIBuild({ claims, bySlug }));
await write("/writing/", writingIndex({ articles }));
for (const [i, a] of articles.entries()) {
  await write(`/writing/${a.slug}/`, article({ a, newer: articles[i - 1], older: articles[i + 1] }));
}

// The signed-in directory goes in its own folder with its own copy of the static files, so the
// public address never serves it. It lists apps from site/apps.yaml.
const apps = YAML.parse(await readFile("site/apps.yaml", "utf8"));
for (const a of apps) for (const key of ["name", "host", "summary"]) if (!a[key]) throw new Error(`apps.yaml: an app is missing "${key}"`);
await cp("site", "dist-directory", { recursive: true, filter: (src) => !src.endsWith(".yaml") && !src.endsWith("robots.txt") });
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

// The stylesheet's address carries a hash of its contents, so a cached copy is never stale.
const cssHash = createHash("sha256").update(await readFile("site/styles.css")).digest("hex").slice(0, 10);
const pages = ["dist/index.html", "dist/how-i-build/index.html", "dist/writing/index.html", "dist/404.html", ...articles.map((a) => `dist/writing/${a.slug}/index.html`), "dist-directory/index.html", "dist-directory/404.html"];
for (const p of pages) {
  const text = await readFile(p, "utf8");
  if (!text.includes('href="/styles.css"')) throw new Error(`${p} does not link the stylesheet`);
  await writeFile(p, text.replace('href="/styles.css"', `href="/styles.css?v=${cssHash}"`));
}
console.log(`built dist/ and dist-directory/: ${articles.length} articles, ${claims.length} claims, ${apps.length} apps, ${pages.length} pages`);
