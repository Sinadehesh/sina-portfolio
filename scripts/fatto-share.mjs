/**
 * The pictures WhatsApp, Instagram and Google show when somebody shares a Fatto! page: 1200 × 630, one per page and
 * language, photographed from the page's own first screen, so they always say the same as the page.
 *
 * Run it after `npm run build` whenever a headline, a colour or a yearly bill on those pages changes:
 *   node scripts/fatto-share.mjs          (needs Playwright with Chromium, which is not part of this project)
 * It writes public/images/fatto/share/<page>-<lang>.jpg; build again afterwards.
 */
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";

const { chromium } = createRequire(join(process.env.NODE_PATH ?? process.cwd(), "x"))("playwright");

const PAGES = {
  street: ["/it/fatto/per-chi", "/fatto/who-for"],
  hotel: ["/it/fatto/hotel", "/fatto/hotels"],
  gym: ["/it/fatto/palestre", "/fatto/gyms"],
  garage: ["/it/fatto/officine", "/fatto/garages"],
  dentist: ["/it/fatto/dentisti", "/fatto/dentists"],
};
/** The yearly bill is an example, and the picture says which one: the two numbers are read from the page. */
const EXAMPLE = {
  hotel: ["Esempio: {a} notti al mese a {b}", "Example: {a} nights a month at {b}"],
  gym: ["Esempio: {a} nuovi iscritti l’anno a {b} al mese", "Example: {a} new members a year at {b} a month"],
  garage: ["Esempio: {a} clienti che spendono {b} l’anno", "Example: {a} customers who spend {b} a year"],
  dentist: ["Esempio: {a} controlli da {b}", "Example: {a} check-ups at {b}"],
};

const CSS = `
*, ::before, ::after { animation: none !important; transition: none !important; }
html { scrollbar-width: none; }
.tr-note { display: none !important; }
.tr-hub { --note: 0rem !important; }
.fp-bar { position: absolute !important; inset: 0 0 auto; padding-top: 2.1rem; z-index: 9; background: none !important; border: 0 !important; }
.fp-bar .fp-wrap { max-width: none; padding-inline: 3.2rem; }
.fp-bar a:not(:first-child) { display: none !important; }
.tr-mark-logo { width: 11rem; }
.tr-hero { grid-template-columns: 3.2rem 30rem 1fr 0; height: 630px; margin: 0; border: 0; overflow: hidden; }
.tr-pitch { padding: 7rem 1.6rem 0 0; }
.tr-kicker { font-size: 1.5rem; margin-bottom: 1.2rem; }
.tr-hero h1 { font-size: var(--share-h1, 4.5rem); }
.tr-offer, .tr-ground > :not(.tr-for) { display: none !important; }
.tr-lead { min-height: 0; height: 630px; grid-column: 3; }
.tr-sky { padding-top: 1.4rem; }
.tr-scene { --under: 8.8rem !important; }
.tr-ground { padding-bottom: 1.3rem; }
.tr-for { font-size: 1.75rem; max-width: 38rem !important; }
.tr-for small { display: block; margin-top: .35rem; font: 600 1.4rem/1.2 var(--font-sans, sans-serif); opacity: .9; }
.st-head { top: 1.5rem; }
`;

const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  const file = [path, `${path}.html`].map((p) => join("out", p)).find((p) => existsSync(p) && statSync(p).isFile());
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;

mkdirSync("public/images/fatto/share", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
for (const [id, paths] of Object.entries(PAGES)) {
  for (const [i, lang] of ["it", "en"].entries()) {
    await page.goto(base + paths[i], { waitUntil: "networkidle" });
    await page.addStyleTag({ content: CSS });
    if (EXAMPLE[id]) {
      await page.evaluate((text) => {
        const [a, b] = [...document.querySelectorAll(".tr-ground input[type=range]")].map((x) => x.getAttribute("aria-valuetext") ?? x.value);
        const small = document.createElement("small");
        small.textContent = text.replace("{a}", a).replace("{b}", b);
        document.querySelector(".tr-for").append(small);
      }, EXAMPLE[id][i]);
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/images/fatto/share/${id}-${lang}.jpg`, type: "jpeg", quality: 86 });
  }
}
await browser.close();
server.close();
