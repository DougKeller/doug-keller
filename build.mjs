// Builds dist/ from site/ and assets/photos/: copies static files, writes resized AVIF/WebP/JPEG
// photos with all embedded metadata (camera, date, GPS) removed, and fills in <picture> tags.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const WIDTHS = [640, 1100, 1600, 2400];
const PHOTOS = { bridge: "assets/photos/bridge.jpg", "tunnel-view": "assets/photos/tunnel-view.jpg" };
const FORMATS = [
  ["avif", (s) => s.avif({ quality: 50, effort: 6 })],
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
    `      <img src="/photos/${name}-${Math.min(1600, w)}.jpg" srcset="${srcset(name, "jpg")}" sizes="${sizes}" width="${w}" height="${Math.round(w * ratio)}" alt="${alt}" ${attrs}>`,
  ].join("\n");
});
if (html.includes("<!--photo:")) throw new Error("a photo placeholder in index.html was not filled in");
await writeFile("dist/index.html", html);
console.log(`built dist/ with ${Object.keys(built).length} photos at widths ${JSON.stringify(Object.fromEntries(Object.entries(built).map(([k, v]) => [k, v.widths])))}`);
