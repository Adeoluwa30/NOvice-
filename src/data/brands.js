// Brand identity studies. These render with their own layout (see
// src/components/BrandStudy.jsx): picture-led, little copy, numbered chapters,
// in the way a brand is usually shown on Behance. Each project in the
// "brand" track points at one of these through its `brand` field.
//
// Block types:
//   { type: "image", ...pic(), bg?, frame?: "plain"|"plate", caption? }
//   { type: "grid", cols: 2|3, items: [pic(), ...], caption? }
//   { type: "palette", colours: [{ name, hex, role, ink? }] }
//   { type: "words", label, items: [...], tone: { bg, ink, accent } }
//   { type: "statement", text }
//   { type: "motion", kind: "paa-outline" | "paa-reveal", caption? }

// An image in /public/assets/<folder>/. Pictures wider than 1100px also ship a
// 1000w variant, which is offered through srcset.
const pic = (folder, name, width, height, alt) => ({
  src: `/assets/${folder}/${name}.webp`,
  small: width > 1100 ? `/assets/${folder}/${name}-1000.webp` : null,
  width,
  height,
  alt,
});

const m = (name, w, h, alt) => pic("munchin", name, w, h, alt);
const p = (name, w, h, alt) => pic("paa", name, w, h, alt);

export const munchinBrand = {
  theme: { bg: "#7B2E08", ink: "#FDCA40", accent: "#1CBB00", paper: "#FBFAF8" },
  hero: m("pouch-p5", 2200, 1913, "Four Munchin chin chin pouches in butter yellow and chocolate brown on black"),
  statement:
    "A home kitchen's chin chin, given a face, a voice and a pack that sells it from across the room.",
  intro:
    "Munchin started as a family recipe and a side hustle. The brief was to turn it into a brand people remember after one bite: fun, a little nostalgic, unmistakably Nigerian, and loud enough to stand out on a crowded shelf and an even more crowded feed.",
  facts: [
    ["Client", "Munchin"],
    ["Year", "January 2026"],
    ["Role", "Brand identity, packaging, art direction"],
    ["Deliverables", "Logo system, guidelines, packaging, print, merch, social"],
  ],
  sections: [
    {
      id: "idea",
      label: "The idea",
      title: "Beyond sweetness.",
      text: "Chin chin is crunch, milkiness and a hint of spice, and the brand had to taste the same way. The direction came from the 60s, 80s and 90s snacks we grew up on: saturated, bubbly, made for families and for sharing.",
      blocks: [
        {
          type: "words",
          label: "Brand personality",
          items: ["Playful", "Confident", "Slightly cheeky", "Youthful, not childish", "Street-smart", "Food first, hype second"],
          tone: { bg: "#1CBB00", ink: "#FBFAF8", accent: "#FDCA40" },
        },
        {
          type: "image",
          ...m("logo-makeup", 1405, 745, "Logo makeup: a baby face, a mouth, cheeks and a piece of dough become one bitten circle"),
          frame: "plate",
          caption: "Baby face, mouth, cheeks and dough: one bitten piece of chin chin.",
        },
        {
          type: "image",
          ...m("logo-explorations", 1815, 1732, "Early wordmark and badge explorations for Munchin"),
          frame: "plate",
          caption: "Explorations: from a single M to the stacked MUN CHIN badge.",
        },
      ],
    },
    {
      id: "mark",
      label: "Logo system",
      title: "A bite you can recognise at thumbnail size.",
      blocks: [
        { type: "image", ...m("primary-logo", 1405, 651, "The Munchin primary logo: a hand-drawn bitten chin chin in a circle"), frame: "plate" },
        { type: "image", ...m("logomark-set", 2000, 547, "Logomark set in outline, butter, chocolate, charcoal and emerald"), frame: "plate" },
        { type: "image", ...m("logotype-set", 2000, 487, "Stacked and single-line Munchin logotypes in every brand colour"), frame: "plain" },
        {
          type: "grid",
          cols: 2,
          items: [
            m("lockup", 885, 594, "Primary lockup: the mark over MUN CHIN with the script line nourishing fullness"),
            m("variations", 1405, 745, "Logo variations and lockups on emerald, charcoal, chocolate and butter"),
            m("lockup-variations", 1405, 745, "Lockup variations: horizontal, stacked and mark only"),
            m("monochromatics", 1405, 745, "Monochrome versions on black and white"),
          ],
        },
        {
          type: "image",
          ...m("badges", 1405, 745, "Munchin badges on emerald, charcoal, chocolate and butter"),
          frame: "plate",
          caption: "Badges for seals, stickers and the top of every pack.",
        },
      ],
    },
    {
      id: "colour",
      label: "Colour",
      title: "Butter, chocolate and a loud green.",
      blocks: [
        {
          type: "palette",
          colours: [
            { name: "Butter", hex: "#FDCA40", role: "The snack itself. Packs, posts, highlights.", ink: "#161616" },
            { name: "Chocolate", hex: "#7B2E08", role: "Warmth and the fried, golden edge.", ink: "#FDCA40" },
            { name: "Emerald", hex: "#1CBB00", role: "The shout. Covers and calls to action.", ink: "#FBFAF8" },
            { name: "Charcoal", hex: "#161616", role: "Type, outlines and merch.", ink: "#FBFAF8" },
            { name: "Flour", hex: "#FBFAF8", role: "Paper and breathing room.", ink: "#161616" },
          ],
        },
      ],
    },
    {
      id: "type",
      label: "Typography",
      title: "Chunky, a little retro, and a script for the sweet bits.",
      blocks: [
        {
          type: "grid",
          cols: 2,
          items: [
            m("type-primary", 1920, 1080, "Primary typeface Luckiest Guy, set in butter yellow"),
            m("type-secondary", 1920, 1080, "Secondary typeface Estampa Script, set in butter yellow"),
          ],
          caption: "Luckiest Guy for headlines, Estampa Script for the flourish, Slackey for captions.",
        },
      ],
    },
    {
      id: "visuals",
      label: "Visual language",
      title: "Every piece of dough, drawn by hand.",
      blocks: [
        { type: "image", ...m("pattern", 2000, 1088, "Hand-painted chin chin pieces: cubes, twists, sticks and crumbs"), frame: "plain", bg: "#EFEFEF" },
        { type: "image", ...m("dough", 2000, 1200, "The illustrated dough set, piece by piece"), frame: "plain", bg: "#EFEFEF" },
        {
          type: "grid",
          cols: 2,
          items: [
            m("stickers", 1337, 2688, "Round stickers: Munch in! Munch on!, Built for snacking, Snack time sorted"),
            m("labels", 1146, 2471, "Seal labels in butter and chocolate with the chin chin pattern"),
          ],
          caption: "Stickers and seals: Munch in! Munch on!, Built for snacking, Snack time, sorted.",
        },
      ],
    },
    {
      id: "packaging",
      label: "Packaging",
      title: "A pouch that sells from across the room.",
      blocks: [
        { type: "image", ...m("pouch-flats", 2400, 1297, "Flat pouch artwork, fronts and backs, in butter and chocolate"), frame: "plain" },
        { type: "image", ...m("pouch-p2", 2200, 1643, "Munchin pouches, window and printed fronts and nutrition backs, on black"), frame: "plain" },
        {
          type: "grid",
          cols: 2,
          items: [
            m("jar-wraps", 1400, 3106, "Wrap-around labels for the Munchin jars"),
            m("pouch-mockups", 1600, 2490, "Pouch renders from every angle"),
          ],
          caption: "Jar wraps for the shelf, pouches for the bag.",
        },
      ],
    },
    {
      id: "print",
      label: "Print",
      title: "Every order arrives with a thank-you.",
      blocks: [
        { type: "image", ...m("bizcard", 2398, 1009, "Munchin business cards, front and back, in chocolate and butter"), frame: "plain" },
        { type: "image", ...m("thankyou", 2400, 1234, "Thank-you cards that ship in every order"), frame: "plain" },
      ],
    },
    {
      id: "merch",
      label: "Merch",
      title: "Throw, crunch, munch.",
      blocks: [
        {
          type: "image",
          ...m("merch", 2400, 968, "Merch artwork on charcoal: mark, badges, wordmarks and crunch scatter prints"),
          frame: "plain",
          caption: "Prints for tees, aprons and tote bags.",
        },
      ],
    },
    {
      id: "social",
      label: "Social",
      title: "Crunch that doesn't apologise.",
      blocks: [
        {
          type: "words",
          label: "Lines from the launch",
          items: ["Once you open it, you're done.", "POV: you said one bite.", "Built for real hunger.", "We don't do boring snacks.", "Snack time found you."],
          tone: { bg: "#FDCA40", ink: "#7B2E08", accent: "#161616" },
        },
        { type: "image", ...m("social-grid", 2400, 1496, "The Munchin launch feed: posts, ads and menu cards"), frame: "plain" },
        {
          type: "grid",
          cols: 3,
          items: [
            m("story1", 648, 1152, "Story template: Do you do bulk orders? Yes!!!"),
            m("story2", 648, 1152, "Story template in chocolate with the oversized wordmark"),
            m("story3", 648, 1152, "Story template in butter"),
          ],
          caption: "Story templates: the frame stays, the photo changes.",
        },
        { type: "image", ...m("highlights", 2000, 309, "Instagram highlight covers: Start, Menu, Order, Reviews, Behind the crunch, FAQ"), frame: "plate" },
      ],
    },
    {
      id: "guidelines",
      label: "Guidelines",
      title: "Thirty-three pages so it stays Munchin.",
      text: "The guideline covers the story, the logo system and its misuse, colour, type, iconography and the applications, so the family can keep the brand consistent without me in the room.",
      blocks: [{ type: "image", ...m("guidelines", 2400, 1386, "Pages from the Munchin brand guideline"), frame: "plain" }],
    },
  ],
};

export const premierAlphaBrand = {
  theme: { bg: "#0D2B26", ink: "#F2F0EA", accent: "#3FA37A", paper: "#F2F0EA" },
  hero: p("reception", 1920, 1080, "Premier Alpha Associates in bronze letters on the reception wall"),
  statement: "A firm that looks established on day one, and quiet enough to let the work speak.",
  intro:
    "Premier Alpha Associates handles business support, accounting and tax for SMEs and enterprises. Their brief was three words: simple, modern, corporate. The answer is one letter that reads two ways, built on one angle, set in pine and green with the calm of a ledger.",
  facts: [
    ["Client", "Premier Alpha Associates"],
    ["Year", "2026"],
    ["Role", "Brand identity, motion, art direction"],
    ["Deliverables", "Logo, motion, colour, type, pattern, stationery, signage, digital"],
  ],
  sections: [
    {
      id: "brief",
      label: "The brief",
      title: "Simple, modern, corporate.",
      text: "Three pillars shaped it: Vision, where you want to be; Strength, the drive to get there; and Opportunities, what the two create together.",
      blocks: [{ type: "image", ...p("brief", 1920, 1080, "The brief: simple, modern, corporate, with Vision, Strength and Opportunities"), frame: "plain" }],
    },
    {
      id: "idea",
      label: "The idea",
      title: "One shape, two readings: the alpha and the P.",
      text: "An alpha usually faces left. Turned to face forward, its open counter becomes the bowl of a P, so Premier sits inside the first letter of the alphabet.",
      blocks: [
        { type: "image", ...p("idea", 1920, 1080, "The alpha as typed, then flipped forward so its counter becomes a P"), frame: "plain" },
        { type: "image", ...p("mark", 1920, 1080, "The Premier Alpha mark in pine on white"), frame: "plain" },
      ],
    },
    {
      id: "construction",
      label: "Construction",
      title: "One angle, four edges.",
      blocks: [
        {
          type: "image",
          ...p("construction", 1920, 1080, "Construction grid: every diagonal at 51 degrees, bars of one weight, a true parallelogram counter"),
          frame: "plain",
          caption: "Every diagonal runs at the counter's 51°. Top and base bars share one weight. The counter is a true parallelogram.",
        },
      ],
    },
    {
      id: "motion",
      label: "Motion",
      title: "The alpha turns and finds the P.",
      text: "The mark wipes in along its own diagonal, the green counter slides in from the lower left, then the name rises. Both loops are drawn live in the browser from the logo's geometry.",
      blocks: [
        { type: "motion", kind: "paa-reveal", caption: "Logo reveal, 5 seconds: alpha, counter, wordmark, pillars." },
        { type: "motion", kind: "paa-outline", caption: "Outline and fill, a 3.6-second loop for holding screens." },
      ],
    },
    {
      id: "lockups",
      label: "Lockups",
      title: "Built for pine, paper and green.",
      blocks: [
        { type: "image", ...p("logo-pine", 1920, 1080, "The stacked lockup in white on pine"), frame: "plain" },
        { type: "image", ...p("lockups", 1920, 1080, "Primary lockup on pine, stacked on paper, mono on Alpha Green"), frame: "plain" },
      ],
    },
    {
      id: "colour",
      label: "Colour",
      title: "Pine grounds everything. Green is only for the rise.",
      blocks: [
        {
          type: "palette",
          colours: [
            { name: "Pine", hex: "#0D2B26", role: "Primary. Grounds every surface.", ink: "#F2F0EA" },
            { name: "Alpha Green", hex: "#3FA37A", role: "The rising stroke. Opportunity only.", ink: "#0A0F0D" },
            { name: "Paper", hex: "#F2F0EA", role: "Warm white for space and print.", ink: "#0D2B26" },
            { name: "Mist", hex: "#DCE5DF", role: "Quiet panels, tables, UI.", ink: "#0D2B26" },
            { name: "Ink", hex: "#0A0F0D", role: "Body text on light.", ink: "#F2F0EA" },
          ],
        },
      ],
    },
    {
      id: "type",
      label: "Typography",
      title: "A modern grotesque with the calm of a ledger.",
      blocks: [
        {
          type: "image",
          ...p("type", 1920, 1080, "Geist Medium and Geist Regular, with the headline Ahead of the numbers"),
          frame: "plain",
          caption: "Geist Medium and Regular: clear numerals, sharp at small sizes, steady at display scale.",
        },
      ],
    },
    {
      id: "pattern",
      label: "Pattern",
      title: "The counter's angle, repeated.",
      blocks: [
        {
          type: "image",
          ...p("pattern", 1920, 1080, "Brand pattern of angled bands in pine and green"),
          frame: "plain",
          caption: "Every fourth band lights up green: the rising stroke, for covers, lanyards, walls and social.",
        },
      ],
    },
    {
      id: "applications",
      label: "In use",
      title: "Established on day one.",
      blocks: [
        { type: "image", ...p("stationery", 1920, 1080, "Business cards, lanyard ID and letterhead on a desk"), frame: "plain" },
        {
          type: "grid",
          cols: 2,
          items: [
            p("envelopes", 1920, 1080, "Envelopes with the mark and the PAA band"),
            p("print1", 1920, 1080, "Company profile book and roll-up banner"),
          ],
        },
        { type: "image", ...p("billboards", 1920, 1080, "Billboard, hanging sign and building wrap: SME? We handle the numbers"), frame: "plain" },
        { type: "image", ...p("digital", 1920, 1080, "App icon on a phone and the website on a laptop: Your books handled properly"), frame: "plain" },
        { type: "image", ...p("team", 1920, 1080, "The team wearing it: lanyards, ID cards and the green band"), frame: "plain" },
        { type: "image", ...p("cover", 1920, 1080, "The mark over a dimly lit meeting"), frame: "plain" },
      ],
    },
  ],
};
