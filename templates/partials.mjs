// Shared page parts. Every page is built from these, so the header, theme picker and footer have one source.
import { THEMES } from "./themes.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NAV = [["/", "Home"], ["/how-i-build/", "How I build"], ["/writing/", "Writing"], ["/about/", "Experience"]];
// The two hosts a page can be built for. The directory is the signed-in landing page: it has its own
// address, sits behind the sign-in gate, and is served from a separate folder (see the Dockerfile).
export const SITE = "https://doug-keller.com";
export const DIRECTORY = "https://directory.doug-keller.com";

// The one script every page carries: it restores and remembers the visitor's theme choice.
export const THEME_SCRIPT = `<script>const t=document.getElementById("t-"+localStorage.getItem("theme"));if(t)t.checked=true;document.addEventListener("change",e=>{if(e.target.name==="theme")localStorage.setItem("theme",e.target.value)});const d=document.querySelector("details.theme");if(d){document.addEventListener("pointerdown",e=>{if(!d.contains(e.target))d.open=false});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&d.open){d.open=false;d.querySelector("summary").focus()}})}</script>`;

// One compact control: it shows the current theme's colours, and opens a list of the places.
export function themePicker() {
  const opt = (value, label, checked = "") =>
    `<input type="radio" name="theme" id="t-${value}" value="${value}"${checked}><label for="t-${value}"><span class="dot ${value === "system" ? "auto" : value}" aria-hidden="true"></span>${label}</label>`;
  return `<details class="theme"><summary><span class="dot now" aria-hidden="true"></span>Theme</summary><fieldset><legend>Theme</legend>${opt("system", "Auto", " checked")}${THEMES.map((t) => opt(t.id, t.name)).join("")}</fieldset></details>`;
}

// The <head> every page shares. `extra` is for a page's own stylesheet or script.
export function head({ title, description, path, origin = SITE, extra = "" }) {
  const fullTitle = title === "Doug Keller" ? title : `${title} · Doug Keller`;
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ebe5dc" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#151415" media="(prefers-color-scheme: dark)">
  <link rel="canonical" href="${origin}${path}">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="alternate" type="application/atom+xml" title="Doug Keller: Writing" href="${SITE}/feed.xml">
  <link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/pixelify-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${origin}${path}">
  <meta property="og:image" content="${SITE}/og.png">
${extra}</head>`;
}

export function page({ title, description, path, current, body, bodyStart = "", directory = false }) {
  const origin = directory ? DIRECTORY : SITE;
  const nav = directory ? "" : `<nav aria-label="Site">${NAV.map(([href, label]) => `<a class="tap" href="${href}"${label === current ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;
  // Signing in lands on the directory. The gate answers /cdn-cgi/access/logout on every address it protects.
  const account = directory ? `<a class="tap account" href="/cdn-cgi/access/logout">Sign out</a>` : `<a class="tap account" href="${DIRECTORY}/">Sign in</a>`;
  return `<!doctype html>
<html lang="en">
${head({ title, description, path, origin, extra: directory ? '  <meta name="robots" content="noindex">\n' : "" })}
<body>
${bodyStart}<a class="skip" href="#main">Skip to content</a>
<header class="wrap bar"><a class="home tap" href="${directory ? SITE : ""}/">Doug Keller</a><div class="bar-right">${nav}</div>${themePicker()}${account}</header>
${body}
<footer class="wrap"><p>The home page is a pixel terrarium drawn in the browser; these pages are plain HTML and CSS. Each theme takes its colours from my photographs of one place in Japan. <a href="https://github.com/DougKeller/doug-keller">Source on GitHub</a></p></footer>
${THEME_SCRIPT}
</body>
</html>
`;
}

export const minutes = (text) => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));
