// Runs by itself after `npm run build` ("postbuild" in package.json).
//
// The frame around every page (app/layout.tsx) asks for the portfolio's own two fonts, Archivo and JetBrains
// Mono, before anything else. The Fatto! pages for one kind of business, and the street that leads to them, use
// neither: on a phone in the street that is 128 KB fetched for nothing. This takes the two requests out of those
// pages. If one of them ever does use such a font, the browser still fetches it, only a moment later.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const SPARE = "[^\"\\\\]*(?:archivo|jetbrains)[^\"\\\\]*";
const IN_THE_HEAD = new RegExp(`<link rel="preload" href="${SPARE}" as="font"[^>]*>`, "g");
const IN_THE_DATA = new RegExp(`:HL\\[\\\\"${SPARE}\\\\",\\\\"font\\\\",\\{[^}]*\\}\\]\\\\n`, "g");

let pages = 0;
let found = 0;
for (const folder of ["out/fatto", "out/it/fatto"]) {
  for (const name of readdirSync(folder).filter((n) => n.endsWith(".html") && !n.startsWith("turkish-bar"))) {
    const file = `${folder}/${name}`;
    const before = readFileSync(file, "utf8");
    const after = before.replace(IN_THE_HEAD, "").replace(IN_THE_DATA, "");
    pages += 1;
    if (after === before) continue;
    found += 1;
    writeFileSync(file, after);
  }
}
console.log(`Spare fonts taken out of ${found} of ${pages} Fatto! pages.`);
if (found < pages) console.warn("Next may have changed how it asks for fonts: see scripts/spare-fonts.mjs. The pages still work.");
