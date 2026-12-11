# Adeoluwa Adeoye, Portfolio

> **This branch is the white edition** (`claude/portfolio-audit-updates-jrgwri`): a second version of
> the portfolio built from the 3 December Chef4Me case-study draft. White ground, Geist, quiet grey
> plates, a sticky section index on case studies. It is a Vercel preview only; `main` (the dark
> edition) stays live at adeoluwa.site until this branch is deliberately merged. Styles live in
> `src/styles/site.css`; case-study structure in `src/data/story.js`.


A custom, multi-page portfolio for **Adeoluwa Adeoye**, product & motion designer.
Editorial layout, oversized condensed typography, scroll-driven motion, and three themes.
The Projects page holds three tabs: UI/UX case studies, a scroll-driven wall of graphic
design work, and motion case studies.

Live design references: [Russell Numo](https://www.russellnumo.nl/) (layout language) and the
previous [Figma site](https://adeoluwaadeoye.figma.site/) (content + brand).

## Stack

- **React 19** + **Vite 7**
- **React Router**, SPA with `/work/:slug` case studies
- **Motion** (Framer Motion), reveals, page transitions, scroll-linked typography and parallax
- **Lenis**, smooth scrolling (disabled for reduced-motion users)
- Plain CSS design tokens, no UI framework, so the typography stays pixel-controlled

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home, marquee hero, selected work, manifesto, capabilities, experience |
| `/work` | Projects, UI/UX tab: the six case studies |
| `/work/graphics` | Projects, Graphics tab: 22 pieces in a diagonal stack with a campaign filter, plus the commissions brief |
| `/work/motion` | Projects, Motion tab: motion case studies, plus an animated coming-soon card |
| `/work/branding` | Projects, Branding tab: brand identity studies (Munchin, Premier Alpha Associates) |
| `/work/chef4me-user` | Chef4me User, mobile app, 2025 |
| `/work/chef4me-chef` | Chef4me Chef, chef web app, 2025 |
| `/work/brandit` | Brandit, e-commerce, 2024 |
| `/work/chef4me-web` | Chef4me Web, user marketplace, 2024 |
| `/work/bubble` | Bubble, legal case management, 2023 |
| `/work/securecomply` | SecureComply, compliance workspace, 2026 |
| `/about` | Bio, numbers, toolkit, journey, principles |
| `/contact` | Email, WhatsApp-style message composer, FAQ |
| `*` | 404 with a way back |

The three Projects tabs are one page (`src/pages/Work.jsx`, tab content in `src/pages/work/`), each on
its own URL so it can be shared, prerendered and indexed. Switching tabs keeps your scroll position and
skips the route wipe. The tabs are listed in `src/data/work.js`. The old `/graphics` URL is a permanent
redirect to `/work/graphics` in `vercel.json`, so existing links keep working.

## Theming

Three themes live in `src/styles/main.css` under `[data-theme="dark|light|brand"]`:
**Night** (default), **Day** and **AdE** (the full-crimson brand theme). The chosen theme is stored
in `localStorage` and applied before paint by a tiny script in `index.html`, so there is no flash.

Brand colour: `#E3063B` (sampled from the logo).

Switching theme cross-fades the palette instead of swapping instantly. The `theme-anim` class is
applied to `<html>` for 520ms by `useTheme`, so only the colours transition and hover/motion
transitions are untouched.

Every route change plays a short page transition: an `AnimatePresence` fade for the content plus a
sheet that sweeps up with the page name (`src/components/RouteWipe.jsx`). Both respect reduced motion.

## Motion and hover text

Every link and button label uses `src/components/SlideText.jsx`. Each character is a clipped mask;
hovering the parent slides a duplicate glyph up from below with a short stagger, and the menu tabs
also shift to `--accent` (red on Night and Day, near-black on the red AdE theme). The duplicate is
drawn with `content: attr(data-char)` pseudo-elements, so the DOM still carries the label exactly
once and copy-paste stays clean. The graphics wall is a vertical stack where the piece at the centre
of the screen is in colour and full size while everything around it falls back to black and white at
two thirds scale (`Flyer` in `src/pages/work/GraphicsWall.jsx`). Each piece also drifts sideways as it passes,
so the column reads as a diagonal, and clicking one opens it full size in a lightbox. Reduced motion
gets the same stack without the colour or scale change.

## Typography

- **Display**, the stack is `"Bunky", "Big Shoulders Display", …`.
  Bunky is a commercial typeface and is not bundled. If you own a webfont licence, drop the files in
  `public/fonts/` and add an `@font-face` block at the top of `src/styles/main.css`; the display stack
  will pick it up automatically. Until then the site falls back to **Big Shoulders Display** (OFL),
  which carries the same tall, condensed uppercase personality.
- **Body**, **Raleway** (OFL), self-hosted.

Only these two families ship with the site. All fonts are self-hosted in `public/fonts/`
(latin subsets) for performance and privacy.

## Content

All copy and project data live in:

- `src/site.js`, profile, bio, numbers, strengths, toolkit, capabilities, experience, FAQ
- `src/data/projects.js`, every case study (product and motion), chapter copy, imagery,
  next-project chain, plus the `upcoming` list behind the coming-soon cards
- `src/data/graphics.js`, the graphic design wall, the pieces in the run, the commissions list
  and the Behance links

Project thumbnails live in `public/assets/thumbs/` (3:2 WebP) and are the product shots from the
previous portfolio. `chef-user.webp` is a 3:2 crop of the red Chef4me User hero
(`public/assets/chef-user/hero.webp`), the image the card originally used.

Case-study imagery was cropped from the original case-study PDFs at 2× and exported as WebP in
`public/assets/<project>/`. Tavens and PAD are intentionally excluded.

### Adding a graphic design piece

Behance blocks plain requests (403) and its embed page only ships the project cover, so the pieces
are hosted locally rather than hot-linked. They were pulled with
[gallery-dl](https://github.com/mikf/gallery-dl), which reads the same API the Behance site uses.
It needs no login or cookies:

```bash
pip install gallery-dl

# what is on the profile (prints URLs only, downloads nothing)
gallery-dl --simulate --get-urls "https://www.behance.net/adeoluwaadeoye"

# the graphic design project, full-size PNGs in order, into ./downloads
gallery-dl -D ./downloads "https://www.behance.net/gallery/213238687/Graphic-Designs"
```

On Windows use `py -m pip install gallery-dl`. Drop the profile URL to the `gallery-dl` command
above and it walks every project on the profile instead of the one gallery.

Then export each piece as two WebPs, 1500px and 760px wide, into `public/assets/graphic/`, and
add an entry to `src/data/graphics.js`: `title`, `client`, `campaign` (it becomes one of the filter
chips), `category`, both paths, the real pixel size of the 1500w file, alt text and a one-line note.
Any converter will do (Squoosh, ImageMagick, `Pillow`); this repo has no image pipeline by design.

Order in that array is the order of the wall, so sorting it is how the wall is composed. Nothing is
cropped: each frame takes the artwork's own proportions.

The wall has two readings, both in `src/pages/work/GraphicsWall.jsx`. On a desktop it is a pinned horizontal
run: the section holds still for the length of the row and scrolling down pans the flyers sideways
past a fixed stage. The vertical offsets step down the screen in runs of five (`BAND`) with a tilt
on every piece (`TILTS`), which is what makes the row read as a diagonal rather than a shelf.
Phones, and anyone whose system asks for less motion, get the vertical walk instead, where the
staggered `LEANS` offset does the same job. Adding a piece lengthens the run automatically, and a
new `campaign` value shows up as a new filter chip with its own count.

### Adding a motion case study

Motion pieces are case studies on the same template as the product work: the brief, the process,
the tools and the thinking, with the motion itself in the chapters.

1. Export each clip as MP4 (H.264, ideally under 8 MB; a WebM next to it is optional but
   smaller) and one still frame of it as a WebP poster, into `public/assets/<project>/`.
2. Add a thumbnail (3:2 WebP, plus a `-900` version) to `public/assets/thumbs/`.
3. Add an entry to `catalogue` in `src/data/projects.js` with `track: "motion"`. It takes every
   field a product study does, plus `tools` (shown in the case-study header) and, on any chapter,
   a `video` in place of `image`. The comment at the top of that file shows the shape.
4. Remove the `motion-01` entry from `upcoming` once the first real study is in.

The study then shows up under the Motion tab, counts and links back within the motion work, and
gets its own prerendered page and sitemap entry. Chapter videos play muted and looped while on
screen. Videos must be self-hosted: the site's Content-Security-Policy only allows media from its
own domain, so YouTube or Vimeo embeds would be blocked unless that policy is widened in
`vercel.json`.

While the Motion tab has a single card, a short note fills the second column
(`src/pages/work/MotionWork.jsx`). The coming-soon card's animation is `SignatureMark`
(`src/components/SignatureMark.jsx`, styles under `.sig` in `main.css`).

### Adding a brand identity study

Brand studies (`track: "brand"`) use their own picture-led layout,
`src/components/BrandStudy.jsx`, instead of the story template: a hero, a one-line statement, a
few facts, then numbered chapters that are almost all imagery.

1. Export the artwork as WebP into `public/assets/<brand>/`. Anything wider than 1100px also
   needs a `-1000.webp` variant for srcset. Add a 1600x1067 thumb and its `-900` variant to
   `public/assets/thumbs/`.
2. Describe the study in `src/data/brands.js` (the comment at the top lists the block types:
   image, grid, palette, words, motion).
3. Add an entry to `catalogue` in `src/data/projects.js` with `track: "brand"` and
   `brand: <your export>`. Its card, share and structured-data fields work as for any study.

The Premier Alpha logo animations are live SVG (`src/components/PaaMotion.jsx`), drawn from the
mark's traced geometry, so they need no video file and run only while on screen.

### The SecureComply case study

SecureComply is the sixth case study in `src/data/projects.js`. Its imagery lives in
`public/assets/securecomply/` (cut from the Figma deck at 1600px and saved as WebP) with the 3:2
card thumb in `public/assets/thumbs/`. The mark in `src/components/SecureComplyMark.jsx` is still the
placeholder shield drawn in `currentColor`; swap in the real logo when it is available.

## Sharing and contact

- `public/assets/og.jpg` is the 1200×630 link preview (portrait, name, role). It is referenced with an
  absolute URL in `index.html`. If the production domain changes, update `og:url`, `og:image`,
  `twitter:image` and the canonical link there and in `src/hooks/usePageMeta.js`.
- WhatsApp: set `whatsapp` in `src/site.js` to the number in international format, digits only
  (for example `"2348012345678"`). Until then the contact composer opens a pre-filled email instead.

> **Contact email:** `src/site.js` currently uses `deoluwadeoye1@gmail.com`. Update the `email` field
> there if you'd rather use a custom-domain address.

## Branches and deploys

One rule: `main` is what visitors see. Nothing lands there until it has been looked at on a preview URL.

| Branch | What it is | Vercel |
| --- | --- | --- |
| `main` | The live site, `adeoluwa.site` | Production deployment |
| `dev` | Work that is finished and reviewed, ready to go live | Preview, the staging link |
| `feature/<thing>` | One piece of work, short-lived | A preview per push or pull request |

Start each piece of work on a `feature/` branch off `dev`, check it on its own preview URL, then merge
it into `dev` for the stable staging link. When `dev` looks right, merge it into `main`, the only branch
that deploys to production. Urgent fixes branch from `main` as `hotfix/<thing>` and merge into both
`main` and `dev` so the two never drift.

Vercel builds every branch, so previews need no extra setup, and preview deployments sit behind Vercel
SSO without touching the live domain. There is no separate staging branch: `dev` and its preview are
staging, `main` is production.

## Deploy

Vercel-ready (`vercel.json` includes SPA rewrites + immutable caching for fonts and assets):

```bash
npm i -g vercel
vercel --prod
```

Or import the GitHub repo in Vercel, framework preset **Vite**, build `npm run build`, output `dist`.

### Custom domain

1. Add the domain in Vercel → Project → Settings → Domains.
2. At your registrar, point the apex `A` record to Vercel's IP and `www` `CNAME` to
   `cname.vercel-dns.com` (Vercel shows the exact values).
3. Vercel provisions the certificate automatically once DNS resolves.

## Accessibility & performance notes

- Reduced-motion is respected (loader, marquees, reveals, parallax and scroll-word effects disabled).
- Marquees are duplicated for looping but hidden from assistive tech.
- Images are lazy-loaded except the first project covers and the active case-study hero.
- Custom cursor is only enabled for fine pointers.
