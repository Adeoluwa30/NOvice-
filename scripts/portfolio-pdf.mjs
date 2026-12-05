// Builds the portfolio PDFs for job applications.
//
//   node scripts/portfolio-pdf.mjs
//
// Produces three A4 documents in /exports:
//   - the home page as a portfolio overview
//   - the Chef4me User (mobile app) case study
//   - the Chef4me Web (customer + chef) case study
//
// Each document is laid out like one continuous editorial document on the
// site's Night theme (its own paging is only the paper), with real text, the
// site's own typefaces and the case-study imagery embedded, so nothing depends
// on a network connection when the PDF is opened.
//
// Requires Playwright's Chromium once:
//   npm i --no-save playwright && npx playwright install chromium

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { projects, projectsIn } from "../src/data/projects.js";
import {
  biography,
  capabilities,
  credentia,
  experience,
  site,
  stats,
} from "../src/site.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "exports");
const BUILD_DIR = path.join(ROOT, ".pdf-build");

const accent = "#d90430";

/* ------------------------------------------------------------------ helpers */

const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const dataUri = (file) =>
  `data:${file.endsWith(".woff2") ? "font/woff2" : "image/webp"};base64,${fs
    .readFileSync(file)
    .toString("base64")}`;

const asset = (publicPath) => path.join(ROOT, "public", publicPath.replace(/^\//, ""));

// WebP dimensions, so every figure can be sized from its real proportions and
// no image is clipped or squashed by the paginated layout.
function webpSize(file) {
  const buffer = fs.readFileSync(file);
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3),
    };
  }
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
  }
  return {
    width: buffer.readUInt16LE(26) & 0x3fff,
    height: buffer.readUInt16LE(28) & 0x3fff,
  };
}

const img = (publicPath, alt = "", widthMm) => {
  const file = asset(publicPath);
  const { width, height } = webpSize(file);
  const style = widthMm ? ` style="width:${widthMm}mm"` : "";
  return `<img src="${dataUri(file)}" alt="${esc(alt)}" width="${width}" height="${height}"${style} />`;
};

// Two figures share the column; a single figure may use all of it.
const figureWidth = (publicPath, maxWidth, maxHeight) => {
  const { width, height } = webpSize(asset(publicPath));
  return Math.min(maxWidth, (maxHeight * width) / height);
};

/* --------------------------------------------------------------- stylesheet */

const fonts = {
  display: dataUri(path.join(ROOT, "src/fonts/big-shoulders-display-latin.woff2")),
  body: dataUri(path.join(ROOT, "public/fonts/raleway-latin.woff2")),
  bodyItalic: dataUri(path.join(ROOT, "public/fonts/raleway-italic-latin.woff2")),
};

const css = `
@font-face {
  font-family: "Display";
  src: url(${fonts.display}) format("woff2");
  font-weight: 100 900;
  font-style: normal;
}
@font-face {
  font-family: "Body";
  src: url(${fonts.body}) format("woff2");
  font-weight: 100 900;
  font-style: normal;
}
@font-face {
  font-family: "Body";
  src: url(${fonts.bodyItalic}) format("woff2");
  font-weight: 100 900;
  font-style: italic;
}

@page { size: A4; margin: 15mm 16mm 18mm; }

*, *::before, *::after { box-sizing: border-box; }

html, body {
  margin: 0;
  background: #ffffff;
  color: #111111;
  font-family: "Body", sans-serif;
  font-size: 9.4pt;
  line-height: 1.62;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

p, h1, h2, h3, h4, figure, blockquote, dl, dd, dt, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; }

.serif { font-family: "Display", sans-serif; text-transform: uppercase; color: ${accent}; }
.eyebrow {
  font-size: 6.6pt;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.55);
  line-height: 1.5;
}
.eyebrow--accent { color: ${accent}; }
.rule { border-top: 0.4pt solid rgba(17, 17, 17, 0.15); }
.avoid { break-inside: avoid; page-break-inside: avoid; }

/* ---------- cover ---------- */

.cover {
  height: 260mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  break-after: page;
  page-break-after: always;
}
.cover__top { display: flex; justify-content: space-between; align-items: baseline; }
.cover__name {
  font-family: "Display", sans-serif;
  font-size: 96pt;
  font-weight: 700;
  line-height: 0.79;
  letter-spacing: -0.005em;
  text-transform: uppercase;
  margin: 2mm 0 0;
}
.cover__name span { display: block; }
.cover__name .accent { color: ${accent}; }
.cover__mid {
  display: grid;
  grid-template-columns: 62mm 1fr;
  gap: 12mm;
  align-items: end;
  padding-top: 8mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
}
.cover__portrait {
  border: 0.4pt solid rgba(17, 17, 17, 0.3);
  background: #f2efe7;
  overflow: hidden;
}
.cover__portrait img {
  width: 100%;
  height: 84mm;
  object-fit: cover;
  object-position: 50% 18%;
  filter: grayscale(1) contrast(1.04);
}
.cover__portrait figcaption {
  display: flex;
  justify-content: space-between;
  font-size: 5.8pt;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.5);
  padding: 2mm 2.4mm;
}
.cover__role {
  font-family: "Display", sans-serif;
  font-size: 21pt;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}
.cover__lede {
  margin-top: 5mm;
  max-width: 88mm;
  font-size: 10.4pt;
  line-height: 1.6;
  color: #3f3d3a;
}
.cover__status {
  display: inline-flex;
  align-items: center;
  gap: 2.4mm;
  margin-top: 6mm;
  font-size: 6.6pt;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.cover__status i {
  width: 4.4pt;
  height: 4.4pt;
  border-radius: 50%;
  background: ${accent};
  display: inline-block;
}
.cover__contact {
  margin-top: 3mm;
  font-size: 8.6pt;
  color: #3f3d3a;
  line-height: 1.9;
}
.cover__contact a { color: inherit; text-decoration: none; }
.cover__stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  padding-top: 5mm;
}
.stat__value {
  font-family: "Display", sans-serif;
  font-size: 30pt;
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: 0.01em;
}
.stat__label {
  margin-top: 2.4mm;
  font-size: 6.6pt;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.62);
}
.stat__note {
  margin-top: 1mm;
  font-size: 6.4pt;
  letter-spacing: 0.06em;
  color: rgba(17, 17, 17, 0.4);
}

/* ---------- sections ---------- */

.sec { margin-top: 13mm; }
.sec:first-of-type { margin-top: 0; }
.sec__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  padding-top: 3.4mm;
  margin-bottom: 7mm;
  break-after: avoid;
  page-break-after: avoid;
}
.sec__title {
  font-family: "Display", sans-serif;
  font-size: 38pt;
  font-weight: 700;
  line-height: 0.88;
  text-transform: uppercase;
  margin: 4mm 0 8mm;
  break-after: avoid;
  page-break-after: avoid;
}
.sec__title .serif { font-size: 0.98em; }
.sec__note {
  font-size: 6.6pt;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.55);
}

/* ---------- selected work ---------- */

.work-grid > *,
.cap > *,
.exp__row > *,
.cs-meta > *,
.outcomes__grid > *,
.credentia__body > * {
  min-width: 0;
}
.work-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9mm 8mm;
}
.card { break-inside: avoid; page-break-inside: avoid; }
.card__media {
  border: 0.4pt solid rgba(17, 17, 17, 0.12);
  background: #f2efe7;
  overflow: hidden;
}
.card__media img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}
.card__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 3mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  margin-top: 3mm;
  padding-top: 2.4mm;
}
.card__title {
  font-family: "Display", sans-serif;
  font-size: 19pt;
  font-weight: 600;
  line-height: 0.95;
  text-transform: uppercase;
}
.card__meta {
  font-size: 6.2pt;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.55);
  text-align: right;
}
.card__line {
  margin-top: 2mm;
  font-size: 8.2pt;
  line-height: 1.55;
  color: #4a4844;
}
.work-note .eyebrow { flex: 0 0 26mm; }
.work-note {
  display: flex;
  gap: 10mm;
  margin-top: 7mm;
  padding-top: 3mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  font-size: 7.6pt;
  line-height: 1.65;
  color: rgba(17, 17, 17, 0.55);
}

/* ---------- capabilities ---------- */

.cap-list { border-top: 0.4pt solid rgba(17, 17, 17, 0.15); }
.cap {
  display: grid;
  grid-template-columns: 12mm 58mm 1fr;
  gap: 6mm;
  align-items: start;
  padding: 4.4mm 0;
  border-bottom: 0.4pt solid rgba(17, 17, 17, 0.12);
  break-inside: avoid;
  page-break-inside: avoid;
}
.cap__index {
  font-size: 6.6pt;
  letter-spacing: 0.1em;
  color: rgba(17, 17, 17, 0.45);
  padding-top: 1.4mm;
}
.cap__title {
  font-family: "Display", sans-serif;
  font-size: 17pt;
  font-weight: 600;
  line-height: 0.98;
  text-transform: uppercase;
}
.cap__blurb { color: #46443f; font-size: 8.8pt; line-height: 1.6; }
.cap__tags {
  margin-top: 2mm;
  font-size: 6.4pt;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.45);
}

/* ---------- experience ---------- */

.exp { border-top: 0.4pt solid rgba(17, 17, 17, 0.15); }
.exp__row {
  display: grid;
  grid-template-columns: 26mm 1fr;
  gap: 5mm;
  padding: 4.2mm 0;
  border-bottom: 0.4pt solid rgba(17, 17, 17, 0.12);
  break-inside: avoid;
  page-break-inside: avoid;
}
.exp__period {
  font-size: 6.6pt;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.55);
  padding-top: 1.6mm;
}
.exp__role { font-size: 10pt; }
.exp__company {
  font-family: "Display", sans-serif;
  font-size: 12pt;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(17, 17, 17, 0.55);
  margin-left: 3mm;
}
.exp__note { margin-top: 1.6mm; font-size: 8.4pt; line-height: 1.6; color: #55524d; }

/* ---------- credentia + closing ---------- */

.credentia {
  border: 0.4pt solid rgba(17, 17, 17, 0.22);
  background: #f7f4ee;
  padding: 8mm;
  break-inside: avoid;
  page-break-inside: avoid;
}
.credentia__title {
  font-family: "Display", sans-serif;
  font-size: 40pt;
  font-weight: 700;
  line-height: 0.9;
  text-transform: uppercase;
}
.credentia__role {
  font-size: 7pt;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${accent};
  margin-top: 2.4mm;
}
.credentia__body {
  display: grid;
  grid-template-columns: 1fr 52mm;
  gap: 8mm;
  margin-top: 6mm;
  padding-top: 5mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.14);
}
.credentia__blurb { font-size: 9pt; line-height: 1.65; color: #3f3d3a; }
.credentia__facts { display: grid; gap: 3mm; }
.credentia__fact dd {
  font-family: "Display", sans-serif;
  font-size: 17pt;
  font-weight: 600;
  line-height: 1;
}
.credentia__fact dt {
  font-size: 5.9pt;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.5);
  margin-top: 1mm;
}

.cta { margin-top: 14mm; border-top: 0.4pt solid rgba(17, 17, 17, 0.15); padding-top: 4mm; }
.cta__title {
  font-family: "Display", sans-serif;
  font-size: 44pt;
  font-weight: 700;
  line-height: 0.94;
  text-transform: uppercase;
  margin: 4mm 0 6mm;
}
.cta__row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8mm;
  align-items: end;
  padding-top: 5mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.14);
}
.cta--closing {
  border-top: 0;
  margin-top: 0;
  min-height: 250mm;
  display: flex;
  flex-direction: column;
  justify-content: center;
  break-before: page;
  page-break-before: always;
}
.cta--closing .cta__title { margin-bottom: 0; }
.cta--closing .cta__row { margin-top: 18mm; }
.cta__note { max-width: 92mm; font-size: 8.6pt; line-height: 1.65; color: #4a4844; }
.contact { text-align: right; font-size: 8.8pt; line-height: 1.85; color: #3f3d3a; }
.contact strong {
  display: block;
  font-family: "Display", sans-serif;
  font-size: 13pt;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #111111;
}
.contact a { color: inherit; text-decoration: none; }
.colophon {
  display: flex;
  justify-content: space-between;
  margin-top: 8mm;
  padding-top: 3mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.12);
  font-size: 6pt;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.4);
}

/* ---------- case study ---------- */

.cs-cover {
  min-height: 254mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  break-after: page;
  page-break-after: always;
}
.cs-cover__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  padding-top: 3.4mm;
}
.cs-title {
  font-family: "Display", sans-serif;
  font-size: 68pt;
  font-weight: 700;
  line-height: 0.84;
  text-transform: uppercase;
  letter-spacing: -0.005em;
  margin: 6mm 0 5mm;
}
.cs-tagline {
  max-width: 132mm;
  font-size: 12pt;
  line-height: 1.5;
  color: #2b2a27;
}
.cs-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5mm 8mm;
  margin: 8mm 0;
  padding: 5mm 0;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  border-bottom: 0.4pt solid rgba(17, 17, 17, 0.15);
}
.cs-meta dt {
  font-size: 5.9pt;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.5);
}
.cs-meta dd { margin-top: 1.4mm; font-size: 8.6pt; line-height: 1.45; }
.cs-hero { border: 0.4pt solid rgba(17, 17, 17, 0.12); overflow: hidden; }
.cs-hero img { width: 100%; height: auto; max-height: 112mm; object-fit: cover; }

.cs-open {
  min-height: 254mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  break-after: page;
  page-break-after: always;
}
.cs-lede {
  max-width: 148mm;
  font-size: 12.4pt;
  line-height: 1.55;
  color: #2b2a27;
  margin-top: 4mm;
}
.cs-challenge {
  margin-top: 10mm;
  padding-top: 6mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  font-family: "Display", sans-serif;
  font-size: 41pt;
  font-weight: 500;
  line-height: 0.98;
  text-transform: uppercase;
  max-width: 168mm;
}
.cs-challenge .serif { color: ${accent}; }

.chapter {
  margin-top: 11mm;
  padding-top: 5mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  break-inside: avoid;
  page-break-inside: avoid;
}
.chapter__media { margin-top: 6mm; }
.chapter__media .figcaption { margin-top: 3mm; }
.chapter__head {
  display: grid;
  grid-template-columns: 22mm 1fr;
  gap: 4mm;
  break-inside: avoid;
  page-break-inside: avoid;
}
.chapter__n {
  font-family: "Display", sans-serif;
  font-size: 26pt;
  font-weight: 600;
  line-height: 0.82;
  color: ${accent};
}
.chapter__title {
  font-family: "Display", sans-serif;
  font-size: 27pt;
  font-weight: 600;
  line-height: 0.96;
  text-transform: uppercase;
  margin: 1.6mm 0 4mm;
}
.chapter__body {
  max-width: 128mm;
  font-size: 9.6pt;
  line-height: 1.68;
  color: #3b3936;
}
.figures {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 6mm;
  margin-top: 6mm;
  break-inside: avoid;
  page-break-inside: avoid;
}
.figures img {
  max-width: 100%;
  height: auto;
  border: 0.4pt solid rgba(17, 17, 17, 0.12);
  background: #f2efe7;
}
.figcaption {
  margin-top: 3mm;
  font-size: 6.6pt;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.5);
}

.cs-quote {
  margin-top: 13mm;
  padding-top: 6mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  break-inside: avoid;
  page-break-inside: avoid;
}
.cs-quote__mark {
  font-family: "Display", sans-serif;
  font-size: 46pt;
  line-height: 0.6;
  color: ${accent};
}
.cs-quote__text {
  margin-top: 3mm;
  max-width: 150mm;
  font-family: "Display", sans-serif;
  font-size: 23pt;
  font-weight: 500;
  line-height: 1.12;
  text-transform: uppercase;
}
.cs-quote__sign {
  margin-top: 4mm;
  font-size: 6.6pt;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(17, 17, 17, 0.55);
}

.outcomes {
  margin-top: 12mm;
  break-inside: avoid;
  page-break-inside: avoid;
}
.outcomes__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7mm;
  border-top: 0.4pt solid rgba(17, 17, 17, 0.15);
  padding-top: 5mm;
}
.outcome { break-inside: avoid; page-break-inside: avoid; }
.outcome__n {
  font-size: 6.2pt;
  letter-spacing: 0.12em;
  color: ${accent};
}
.outcome h4 {
  font-family: "Display", sans-serif;
  font-size: 15pt;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
  margin: 2mm 0 2mm;
}
.outcome p { font-size: 8.2pt; line-height: 1.6; color: #4a4844; }

.faq { margin-top: 12mm; }
.faq__item {
  display: grid;
  grid-template-columns: 8mm 1fr;
  gap: 4mm;
  padding: 4mm 0;
  border-bottom: 0.4pt solid rgba(17, 17, 17, 0.12);
  break-inside: avoid;
  page-break-inside: avoid;
}
.faq__n {
  font-size: 6.2pt;
  letter-spacing: 0.1em;
  color: rgba(17, 17, 17, 0.45);
  padding-top: 1.2mm;
}
.faq__q { font-size: 9.6pt; font-weight: 500; }
.faq__a { margin-top: 1.8mm; font-size: 8.6pt; line-height: 1.65; color: #4a4844; }
`;

/* ------------------------------------------------------------------ pieces */

const coverStats = (items) => `
  <div class="cover__stats">
    ${items
      .map(
        (stat) => `
      <div>
        <div class="stat__value">${esc(stat.value)}</div>
        <div class="stat__label">${esc(stat.label)}</div>
        <div class="stat__note">${esc(stat.note)}</div>
      </div>`
      )
      .join("")}
  </div>`;

const contactBlock = () => `
  <div class="contact">
    <strong>${esc(site.name)}</strong>
    ${esc(site.role)}<br />
    <a href="mailto:${esc(site.email)}">${esc(site.email)}</a><br />
    adeoluwa.site<br />
    ${esc(site.location)}
  </div>`;

const colophon = (label) => `
  <div class="colophon">
    <span>${esc(site.name)} — ${esc(label)}</span>
    <span>${esc(site.email)}</span>
  </div>`;

/* --------------------------------------------------------------- home doc */

function homeDocument() {
  const workCards = projectsIn("product")
    .map(
      (project) => `
      <article class="card">
        <div class="card__media">${img(project.thumb, `${project.title} cover`)}</div>
        <div class="card__head">
          <h3 class="card__title">${esc(project.display)}
            ${project.displayAccent ? `<span class="serif">${esc(project.displayAccent)}</span>` : ""}
          </h3>
          <p class="card__meta">${esc(project.kind)}<br />${esc(project.year)}</p>
        </div>
        <p class="card__line">${esc(project.tagline)}</p>
      </article>`
    )
    .join("");

  const capabilityRows = capabilities
    .map(
      (item) => `
      <div class="cap">
        <span class="cap__index">(${esc(item.index)})</span>
        <h3 class="cap__title">${esc(item.title)}</h3>
        <div>
          <p class="cap__blurb">${esc(item.blurb)}</p>
          <p class="cap__tags">${item.tags.map(esc).join(" &nbsp;·&nbsp; ")}</p>
        </div>
      </div>`
    )
    .join("");

  const experienceRows = experience
    .map(
      (item) => `
      <div class="exp__row">
        <span class="exp__period">${esc(item.period)}</span>
        <div>
          <p class="exp__role">${esc(item.role)}<span class="exp__company">${esc(item.company)}</span></p>
          <p class="exp__note">${esc(item.note)}</p>
        </div>
      </div>`
    )
    .join("");

  return `
  <section class="cover">
    <div class="cover__top">
      <span class="eyebrow">Portfolio — 2026</span>
      <span class="eyebrow">${esc(site.location)} · WAT</span>
    </div>

    <h1 class="cover__name">
      <span>Adeoluwa</span>
      <span class="accent">Adeoye</span>
    </h1>

    <div class="cover__mid">
      <figure class="cover__portrait">
        ${img("/assets/portrait-1100.webp", `Portrait of ${site.name}`)}
        <figcaption><span>Lagos, NG</span><span>✳</span></figcaption>
      </figure>
      <div>
        <p class="cover__role">Product &amp;<br />Motion Designer</p>
        <p class="cover__lede">${esc(
          "I design mobile apps, web platforms and the design systems that keep them coherent, then give them the movement that makes them memorable."
        )}</p>
        <p class="cover__status"><i></i>${esc(site.availability)}</p>
        <p class="cover__contact">
          <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
          &nbsp;·&nbsp; adeoluwa.site<br />
          ${site.socials.map((social) => esc(social.label)).join(" &nbsp;·&nbsp; ")}
        </p>
      </div>
    </div>

    ${coverStats(stats)}
  </section>

  <section class="sec">
    <div class="sec__head">
      <p class="eyebrow">(01) Selected projects</p>
      <p class="sec__note">2022 — 2026</p>
    </div>
    <h2 class="sec__title">Designs uniquely <span class="serif">made</span><br />for the brand.</h2>

    <div class="work-grid">${workCards}</div>

    <div class="work-note">
      <span class="eyebrow">The work</span>
      <p>Six case studies across food, fashion, law and compliance, each designed end to end, from
      the first question to the shipped interface. Graphic design and motion work sit beside them in
      the full portfolio.</p>
    </div>
  </section>

  <section class="sec">
    <div class="sec__head">
      <p class="eyebrow">(02) What I do</p>
      <p class="sec__note">Services</p>
    </div>
    <h2 class="sec__title">From the first question<br />to the <span class="serif">shipped</span> screen.</h2>
    <div class="cap-list">${capabilityRows}</div>
  </section>

  <section class="sec">
    <div class="sec__head">
      <p class="eyebrow">(03) Journey</p>
      <p class="sec__note">Experience</p>
    </div>
    <div class="exp">${experienceRows}</div>
  </section>

  <section class="sec">
    <div class="sec__head">
      <p class="eyebrow">(04) Currently building</p>
      <p class="sec__note">Live</p>
    </div>
    <div class="credentia">
      <h2 class="credentia__title">${esc(credentia.name)}</h2>
      <p class="credentia__role">${esc(credentia.role)}</p>
      <div class="credentia__body">
        <p class="credentia__blurb">${esc(credentia.blurb)}</p>
        <dl class="credentia__facts">
          ${credentia.facts
            .map(
              (fact) => `
          <div class="credentia__fact">
            <dd>${esc(fact.value)}</dd>
            <dt>${esc(fact.label)}</dt>
          </div>`
            )
            .join("")}
        </dl>
      </div>
    </div>
  </section>

  <section class="cta">
    <p class="eyebrow">(05) Next</p>
    <h2 class="cta__title">Got an idea <span class="serif">in mind?</span><br />Let’s make it <span class="serif">real.</span></h2>
    <div class="cta__row">
      <p class="cta__note">${esc(site.availabilityNote)}</p>
      ${contactBlock()}
    </div>
    ${colophon("Portfolio 2026")}
  </section>
  `;
}

/* ---------------------------------------------------------- case study doc */

function caseStudyDocument(project) {
  const chapters = project.chapters
    .map((chapter, index) => {
      const media = chapter.compare
        ? `<div class="figures">${[chapter.compare.before, chapter.compare.after]
            .map((image) => img(image.src, image.alt, figureWidth(image.src, 84, 128)))
            .join("")}</div>`
        : chapter.images
        ? `<div class="figures">${chapter.images
            .map((image) => img(image.src, image.alt, figureWidth(image.src, 84, 128)))
            .join("")}</div>`
        : chapter.image
          ? `<div class="figures figures--single">${img(
              chapter.image,
              chapter.alt || chapter.title,
              figureWidth(chapter.image, 178, 132)
            )}</div>`
          : "";

      return `
      <section class="chapter">
        <div>
          <div class="chapter__head">
            <span class="chapter__n">${String(index + 1).padStart(2, "0")}</span>
            <div>
              <p class="eyebrow">${esc(chapter.eyebrow)}</p>
              <h3 class="chapter__title">${esc(chapter.title)}</h3>
            </div>
          </div>
          <p class="chapter__body">${esc(chapter.body)}</p>
        </div>
        <div class="chapter__media">
          ${media}
          ${chapter.note ? `<p class="figcaption">${esc(chapter.note)}</p>` : ""}
        </div>
      </section>`;
    })
    .join("");

  const outcomes = project.outcomes
    .map(
      (item, index) => `
      <div class="outcome">
        <span class="outcome__n">0${index + 1}</span>
        <h4>${esc(item.label)}</h4>
        <p>${esc(item.text)}</p>
      </div>`
    )
    .join("");

  const faqs = (project.faqs || [])
    .map(
      (item, index) => `
      <div class="faq__item">
        <span class="faq__n">0${index + 1}</span>
        <div>
          <p class="faq__q">${esc(item.q)}</p>
          <p class="faq__a">${esc(item.a)}</p>
        </div>
      </div>`
    )
    .join("");

  const meta = [
    ["Client", project.client],
    ["Industry", project.industry],
    ["Year", project.year],
    ["Role", project.role],
    ["Platform", project.platform],
    ["Scope", project.scope],
  ]
    .map(
      ([label, value]) => `
      <div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`
    )
    .join("");

  // The site shows this as a three-step strip under the challenge; in print it
  // reuses the outcome grid so the two documents read as one system.
  const processBlock = (project.process || []).length
    ? `
  <section class="outcomes process">
    <div class="sec__head">
      <p class="eyebrow">(How I worked)</p>
      <p class="sec__note">The order of decisions</p>
    </div>
    <div class="outcomes__grid">${project.process
      .map(
        (step, index) => `
      <div class="outcome">
        <span class="outcome__n">0${index + 1}</span>
        <h4>${esc(step.label)}</h4>
        <p>${esc(step.text)}</p>
      </div>`
      )
      .join("")}</div>
  </section>`
    : "";

  return `
  <section class="cs-cover">
    <div>
      <div class="cs-cover__top">
        <span class="eyebrow">Case study — ${esc(project.index)} / ${String(
          projectsIn(project.track || "product").length
        ).padStart(2, "0")}</span>
        <span class="eyebrow">${esc(site.name)}</span>
      </div>

      <p class="eyebrow eyebrow--accent" style="margin-top:6mm">${esc(project.kind)}</p>
      <h1 class="cs-title">${esc(project.display)}
        ${project.displayAccent ? `<span class="serif">${esc(project.displayAccent)}</span>` : ""}
      </h1>
      <p class="cs-tagline">${esc(project.tagline)}</p>

      <dl class="cs-meta">${meta}</dl>
    </div>

    <figure class="cs-hero">${img(project.cover, `${project.title} cover`)}</figure>
  </section>

  <section class="cs-open">
    <div>
      <p class="eyebrow">(The brief)</p>
      <p class="cs-lede">${esc(project.summary)}</p>
      <h2 class="cs-challenge">${esc(project.challenge)}</h2>
    </div>

    <section class="cs-quote">
      <span class="cs-quote__mark">“</span>
      <blockquote class="cs-quote__text">${esc(project.quote)}</blockquote>
      <p class="cs-quote__sign">${esc(site.name)} — ${esc(project.role)}</p>
    </section>
  </section>

  ${processBlock}

  ${chapters}

  <section class="outcomes">
    <div class="sec__head">
      <p class="eyebrow">(The outcome)</p>
      <p class="sec__note">What changed</p>
    </div>
    <div class="outcomes__grid">${outcomes}</div>
  </section>

  <section class="faq">
    <div class="sec__head">
      <p class="eyebrow">(Questions)</p>
      <p class="sec__note">${esc(project.title)}</p>
    </div>
    <h2 class="sec__title">About this <span class="serif">project.</span></h2>
    ${faqs}
  </section>

  <section class="cta cta--closing">
    <div>
      <p class="eyebrow">(Contact)</p>
      <h2 class="cta__title">Let’s make<br />something <span class="serif">real.</span></h2>
    </div>
    <div class="cta__row">
      <p class="cta__note">${esc(site.availabilityNote)}</p>
      ${contactBlock()}
    </div>
  </section>
  `;
}

/* ---------------------------------------------------------------- document */

function documentHtml(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(title)}</title>
<meta name="author" content="${esc(site.name)}" />
<meta name="description" content="${esc(site.name)}, ${esc(site.role)}, portfolio." />
<style>${css}</style>
</head>
<body>${body}</body>
</html>`;
}

/* ------------------------------------------------------------------- build */

const documents = [
  {
    file: "Adeoluwa-Adeoye-Portfolio-2026.pdf",
    title: `${site.name} — Portfolio 2026`,
    html: () => documentHtml(`${site.name} — Portfolio 2026`, homeDocument()),
  },
  ...["chef4me-user", "chef4me-web", "securecomply"].map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    const title = `${site.name} — ${project.title} case study`;
    return {
      file: `Adeoluwa-Adeoye-${project.title.replace(/\s+/g, "-")}-Case-Study.pdf`,
      title,
      html: () => documentHtml(title, caseStudyDocument(project)),
    };
  }),
];

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(BUILD_DIR, { recursive: true });

const browser = await chromium.launch({ args: ["--disable-gpu"] });
const page = await browser.newPage();

for (const doc of documents) {
  const html = doc.html();
  const htmlPath = path.join(BUILD_DIR, `${path.basename(doc.file, ".pdf")}.html`);
  fs.writeFileSync(htmlPath, html);

  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).map((image) => image.decode().catch(() => {})));
  });

  const pdfPath = path.join(OUT_DIR, doc.file);
  await page.pdf({
    path: pdfPath,
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
  });

  const size = (fs.statSync(pdfPath).size / 1024).toFixed(0);
  console.log(`wrote ${doc.file} (${size} kB)`);
}

await browser.close();
