// Builds dist/ from site/ and assets/photos/: copies static files, writes resized AVIF/WebP/JPEG
// photos with all embedded metadata (camera, date, GPS) removed, and fills in <picture> tags.
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const WIDTHS = [480, 800, 1280];
const PHOTOS = { bamboo: "assets/photos/bamboo.jpg", torii: "assets/photos/torii.jpg", "tokyo-tower": "assets/photos/tokyo-tower.jpg" };
const FORMATS = [
  ["avif", (s) => s.avif({ quality: 50, effort: 4 })],
  ["webp", (s) => s.webp({ quality: 74 })],
  ["jpg", (s) => s.jpeg({ quality: 78, mozjpeg: true })],
];

await rm("dist", { recursive: true, force: true });
await mkdir("dist/photos", { recursive: true });
await cp("site", "dist", { recursive: true });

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
let html = await readFile("site/index.html", "utf8");
html = html.replace(/<!--photo:([\w-]+) sizes="([^"]+)" alt="([^"]+)" (.*?)-->/g, (_, name, sizes, alt, attrs) => {
  if (!built[name]) throw new Error(`index.html refers to an unknown photo: ${name}`);
  const { widths, ratio } = built[name];
  const w = widths.at(-1);
  return [
    `<source type="image/avif" srcset="${srcset(name, "avif")}" sizes="${sizes}">`,
    `      <source type="image/webp" srcset="${srcset(name, "webp")}" sizes="${sizes}">`,
    `      <img src="/photos/${name}-${w}.jpg" srcset="${srcset(name, "jpg")}" sizes="${sizes}" width="${w}" height="${Math.round(w * ratio)}" alt="${alt}" ${attrs}>`,
  ].join("\n");
});
if (html.includes("<!--photo:")) throw new Error("a photo placeholder in index.html was not filled in");
await writeFile("dist/index.html", html);

// The stylesheet's address carries a hash of its contents, so a cached copy is never stale.
const cssHash = createHash("sha256").update(await readFile("site/styles.css")).digest("hex").slice(0, 10);
for (const page of ["index.html", "404.html"]) {
  const text = await readFile(`dist/${page}`, "utf8");
  if (!text.includes('href="/styles.css"')) throw new Error(`${page} does not link the stylesheet`);
  await writeFile(`dist/${page}`, text.replace('href="/styles.css"', `href="/styles.css?v=${cssHash}"`));
}
console.log(`built dist/ with ${Object.keys(built).length} photos at widths ${JSON.stringify(Object.fromEntries(Object.entries(built).map(([k, v]) => [k, v.widths])))}`);
