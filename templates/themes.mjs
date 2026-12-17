// The places, as themes. Each place in the terrarium (src/terrarium/scenes/) has one entry here,
// with the colours its panels and the article pages take. The colours come from that place's mood
// board in Photo Moments: the ones that set it apart from the rest of the trip.
export const THEMES = [
  { id: "kyoto", name: "Kyoto", dark: false, paper: "#ebe5dc", panel: "#e2dbcf", ink: "#201c1b", muted: "#5b5448", rule: "#cbc2b4", signal: "#a33a24" },
  { id: "tokyo", name: "Tokyo", dark: true, paper: "#151415", panel: "#1f1c1f", ink: "#e7dccb", muted: "#b09d8b", rule: "#3a3336", signal: "#e0607f" },
  { id: "kanazawa", name: "Kanazawa", dark: false, paper: "#e7e9e6", panel: "#dcdfda", ink: "#1f2320", muted: "#515a50", rule: "#c3c9c1", signal: "#01548b" },
  { id: "hakone", name: "Hakone", dark: true, paper: "#1d1a19", panel: "#28231f", ink: "#e6ded2", muted: "#b0a08e", rule: "#40372f", signal: "#b0c8e6" },
  { id: "nara", name: "Nara", dark: false, paper: "#f0ebe4", panel: "#e6dfd6", ink: "#2a2422", muted: "#5d544e", rule: "#d1c6bb", signal: "#2a5cab" },
  { id: "osaka", name: "Osaka", dark: true, paper: "#1a1717", panel: "#251f1e", ink: "#ecdfd0", muted: "#b5a08f", rule: "#3d3230", signal: "#f0b23c" },
];

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

const vars = (t) => `color-scheme: ${t.dark ? "dark" : "light"}; --paper: ${t.paper}; --panel: ${t.panel}; --ink: ${t.ink}; --muted: ${t.muted}; --rule: ${t.rule}; --signal: ${t.signal}; --tint: ${t.signal}26; --shadow: ${t.signal}55;`;

// The stylesheet rules for the themes. Fails if any theme's text would miss WCAG AA (4.5:1).
export function themeCss() {
  for (const t of THEMES) {
    for (const [what, fg, bg] of [["ink on paper", t.ink, t.paper], ["muted on paper", t.muted, t.paper], ["muted on panel", t.muted, t.panel], ["accent on paper", t.signal, t.paper], ["accent on panel", t.signal, t.panel]]) {
      const ratio = contrast(fg, bg);
      if (ratio < 4.5) throw new Error(`theme ${t.id}: ${what} is ${ratio.toFixed(2)}:1, below 4.5:1`);
    }
  }
  const [day, night] = [THEMES.find((t) => !t.dark), THEMES.find((t) => t.dark)];
  return [
    "/* Themes: one for each place. Written by the build from templates/themes.mjs. */",
    `:root { ${vars(day)} }`,
    `@media (prefers-color-scheme: dark) { :root:has(#t-system:checked) { ${vars(night)} } }`,
    ...THEMES.map((t) => `:root:has(#t-${t.id}:checked) { ${vars(t)} }`),
    ...THEMES.map((t) => `.theme .dot.${t.id} { background: linear-gradient(90deg, ${t.paper} 50%, ${t.signal} 50%); }`),
    `.theme .dot.auto { background: linear-gradient(90deg, ${day.paper} 0 25%, ${day.signal} 25% 50%, ${night.paper} 50% 75%, ${night.signal} 75%); }`,
  ].join("\n") + "\n";
}
