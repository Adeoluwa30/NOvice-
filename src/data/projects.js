import { chef4meUserStory } from "./story.js";

const img = (project, name) => `/assets/${project}/${name}.webp`;

// Every case study belongs to a track, which decides the Projects tab it
// appears under: "product" (the default) or "motion". Both use the same case
// study page, so a motion piece gets the brief, the process, the tools and the
// thinking, not just a video.
//
// Motion case studies can use two extra fields:
// - `tools`: what it was made in, e.g. ["Figma", "After Effects"]. Shown in the
//   case study header. Any project can have it.
// - a chapter `video` in place of `image`:
//     video: {
//       src: "/assets/<project>/<name>.mp4",    // H.264, ideally under 8 MB
//       webm: "/assets/<project>/<name>.webm",  // optional, smaller
//       poster: "/assets/<project>/<name>.webp", // a still frame
//       width: 1920,
//       height: 1080,
//     },
//   It plays muted and looped while it is on screen. Videos must be
//   self-hosted: the site's security policy blocks YouTube and Vimeo embeds.

const catalogue = [
  {
    slug: "chef4me-user",
    // Written section by section: see src/data/story.js.
    story: chef4meUserStory,
    index: "01",
    title: "Chef4me User",
    display: "Chef4me",
    displayAccent: "User",
    kind: "Food · Mobile",
    tone: "red",
    discipline: "Product Design",
    year: "2025",
    client: "Chef4me",
    industry: "Food & Hospitality",
    role: "UI/UX Design, Design System",
    platform: "iOS & Android",
    scope: "End-to-end product design",
    tagline:
      "A mobile app that lets anyone hire a private chef, order chef-made meals or request a custom quote, all in one place.",
    summary:
      "Hiring a private chef or ordering a custom, chef-made meal usually means long chats, unclear pricing and a lot of back-and-forth. Chef4me set out to connect people directly with chefs, and the user app had to carry the hard parts for them: custom quotes, single and multi-day hires, and three different ways to get the food.",
    challenge:
      "Hiring, ordering and quoting are three different jobs. They had to live in one app without it feeling like three apps stitched together.",
    cover: img("chef-user", "hero"),
    thumb: "/assets/thumbs/chef-user.webp",
    process: [
      {
        label: "Start with the hesitation",
        text: "The question was never the menu, it was whether a stranger could be trusted with the kitchen. The work started there: reviews, ratings and proximity before food.",
      },
      {
        label: "Split the three behaviours",
        text: "Hiring, ordering and quoting each got their own logic, while navigation, vocabulary and components stayed shared across all three.",
      },
      {
        label: "Rehearse the long path",
        text: "The quote and checkout flows were walked end to end until every screen asked for one decision, and nothing arrived as a surprise.",
      },
    ],
    chapters: [
      {
        eyebrow: "Trust",
        title: "Designing for trust",
        body:
          "Hiring a chef means letting a stranger into your home, or trusting them with your food. So the chef profile works like a storefront: verified reviews, visible ratings, a clear About section and enough of the chef's personality that the choice feels personal rather than random.",
        figures: [
          { src: img("chef-user", "profile-map"), alt: "Chef4me map view with chefs nearby", layout: "tall" },
          { src: img("chef-user", "profile-chef"), alt: "Chef4me chef profile screen", layout: "tall" },
        ],
        note: "Find chefs by cuisine and distance, then meet the person behind the menu.",
      },
      {
        eyebrow: "Complexity",
        title: "A wizard, not a form",
        body:
          "A custom order needs a lot of detail. Instead of one long form, the quote request is a step-by-step wizard: event details first, then food preferences. Each screen asks for one kind of decision, so the whole request feels lighter and is easier to finish.",
        image: img("chef-user", "wizard"),
        alt: "Chef4me quote wizard with dish and dietary preference selection",
        note: "Guest ages, dishes and dietary needs, one decision at a time.",
      },
      {
        eyebrow: "Logic",
        title: "Hiring isn't one-size-fits-all",
        body:
          "A one-day hire needs a date, a time and a guest count. A multi-day hire needs a weekly schedule, repeat menus and more. I designed a separate path for each, so the app only ever asks for what that event actually needs.",
        image: img("chef-user", "quote"),
        alt: "Chef4me event time and guest count selection cards",
        // A capture this dense is shown smaller than the full-width screens, so
        // the interface stays sharp instead of being blown up.
        compact: true,
        note: "Short for simple hires, complete for complex ones.",
      },
      {
        eyebrow: "Logistics",
        title: "Checkout without the guesswork",
        body:
          "Home service, dispatch and pickup are genuinely different jobs. Choosing the method before checkout, instead of folding it into an address field, removes ambiguous addresses and surprise fees at the final step.",
        image: img("chef-user", "checkout"),
        alt: "Chef4me checkout and delivery selection screens",
        note: "Home service, dispatch or pickup, chosen before the basket is confirmed.",
      },
    ],
    quote:
      "The work was making three products feel like one. Hiring, ordering and quoting now share one app, one vocabulary and one set of components.",
    outcomes: [
      {
        label: "Logistics",
        text: "Streamlined checkout by separating Dispatch and Pickup workflows, reducing user error at the final step.",
      },
      {
        label: "Flexibility",
        text: "A custom quoting system that lets chefs monetise unique services beyond standard menus.",
      },
      {
        label: "Scalability",
        text: "A modular design system that supports rapid feature expansion as the product grows.",
      },
    ],
    faqs: [
      {
        q: "What was the hardest part of the Chef4me User app?",
        a: "Holding three behaviours (hiring a chef, ordering meals and requesting a quote) inside one app without making it feel like three products stitched together. Each flow got its own logic, while navigation, vocabulary and components stayed shared.",
      },
      {
        q: "How did you keep custom quotes from feeling like a form?",
        a: "The quote request became a step-by-step wizard: event details first, then food preferences. Each screen asks for one kind of decision, and the flow only requests what the event actually needs.",
      },
      {
        q: "How did the design handle delivery, dispatch and pickup?",
        a: "They are genuinely different jobs, so they were separated before checkout instead of merged into one address field. Choosing the method first removes ambiguous addresses and surprise fees at the final step.",
      },
    ],
    next: "chef4me-chef",
  },
  {
    slug: "chef4me-chef",
    headline: "Chef4me Chef: running a kitchen business between services",
    index: "02",
    title: "Chef4me Chef",
    display: "Chef4me",
    displayAccent: "Chef",
    kind: "Food · Web App",
    tone: "ink",
    discipline: "Product Design",
    year: "2025",
    client: "Chef4me",
    industry: "Food & Hospitality",
    role: "UI/UX Design, Design System",
    platform: "Web App",
    scope: "Dashboard, storefront & premium",
    tagline:
      "A web app where chefs manage orders, menus, earnings and their storefront, all from one place.",
    summary:
      "Many chefs would rather run their business from a bigger screen. The Chef4me web app gives them one place to take orders, update menus and their food gallery, track payments and talk to clients, whether they are at home, in a kitchen or at an event. It had to be quick to learn, even for chefs who don't think of themselves as tech-savvy.",
    challenge:
      "How do you help a chef run a business in the minutes between cooking? That question shaped every screen.",
    cover: img("chef-chef", "hero"),
    thumb: "/assets/thumbs/chef-chef.webp",
    process: [
      {
        label: "Design from the counter",
        text: "Chefs work standing, between services, with a kitchen behind them. Every layout was judged at that distance, not on a desktop mockup.",
      },
      {
        label: "One screen, one job",
        text: "Orders, menus, earnings and logistics each got a screen of their own, so no two of them compete for the same attention.",
      },
      {
        label: "Sell the upgrade inside the product",
        text: "Instead of a feature list, Premium is shown as the storefront, assets and URL a chef would actually get.",
      },
    ],
    chapters: [
      {
        eyebrow: "Approach",
        title: "Approachable, not overwhelming",
        body:
          "Chefs work on their feet, in busy kitchens. The dashboard had to be readable at a glance from across a counter, not studied at a desk. Clear hierarchy, generous spacing and a calm visual style keep it from feeling like accounting software.",
        image: img("chef-chef", "tablet"),
        alt: "Chef4me chef dashboard on a tablet on a marble kitchen counter",
        note: "The dashboard, in the room where the work actually happens.",
      },
      {
        eyebrow: "Structure",
        title: "Built around how chefs work",
        body:
          "Some chefs deliver meals; others cook in clients' homes. One interface serves both by showing only what applies: menus, discounts and promotions appear where they are relevant and stay out of the way when they are not.",
        image: img("chef-chef", "menus"),
        alt: "Chef4me menu details and discounts management screens",
        note: "A powerful back office that still feels simple.",
      },
      {
        eyebrow: "Clarity",
        title: "Everything in its place",
        body:
          "Orders, earnings, ratings and availability sit in one readable view. Storefront settings are grouped by the job they do, so changing a price or publishing a menu never means digging through settings.",
        image: img("chef-chef", "monitor"),
        alt: "Chef4me storefront management on a desktop monitor",
        note: "A storefront a chef can update between services.",
      },
      {
        eyebrow: "Growth",
        title: "Premium, made simple",
        body:
          "Chef4me Premium gives chefs a personalised storefront, business assets and a custom URL. The upgrade had to feel worth it, not complicated, so each screen shows what Premium would change for that chef instead of listing features.",
        image: img("chef-chef", "premium"),
        alt: "Chef4me Premium upgrade screen on a marble background",
        note: "Selling an upgrade by showing the outcome, not the feature list.",
      },
      {
        eyebrow: "Quotes",
        title: "Answering a catering request with a menu",
        body:
          "When a customer asks for a quote, the chef answers with a menu, not a number in a chat. The Create Menu side sheet opens over the request, keeps the event type, service style and guest count in view, and lets the chef build options course by course with the price per guest. The customer gets a menu they can compare; the chef never retypes the brief.",
        image: img("chef-chef", "create-menu"),
        alt: "Chef4me Create Menu side sheet over the quotes list, with courses, meal options and price per guest",
        note: "The request stays in view while the chef builds the answer.",
      },
      {
        eyebrow: "Onboarding",
        title: "A Prep Room for new chefs",
        body:
          "A new chef does not know what makes a storefront sell. The Prep Room is a short guided tour plus a library of guides (building a storefront, credentials, a first impression that counts) alongside the Premium and marketplace cards, so learning the product and growing the business sit on the same page.",
        image: img("chef-chef", "prep-room"),
        alt: "Chef4me Prep Room with storefront guides and cards for Premium and the marketplace, during a guided tour",
        note: "Guides and a short tour, next to the work they explain.",
      },
    ],
    quote:
      "The goal was a management tool that feels approachable, not overwhelming, for someone who would rather be cooking.",
    outcomes: [
      {
        label: "One place",
        text: "Orders, menus, earnings and kitchen logistics brought into a single, coherent workspace.",
      },
      {
        label: "Less friction",
        text: "Conditional content blocks and progressive disclosure keep the interface clean as features grow.",
      },
      {
        label: "A clear upgrade",
        text: "A premium flow that communicates value through the product itself rather than a feature list.",
      },
    ],
    faqs: [
      {
        q: "Why a web app for chefs instead of a phone app?",
        a: "Chefs manage menus, orders and earnings at a desk or counter, often between services. A larger canvas keeps the whole business visible at once instead of burying it behind tabs on a phone.",
      },
      {
        q: "How do you design a dashboard for someone who is also cooking?",
        a: "By working at a glance. Clear hierarchy, generous spacing and a calm visual language mean the important numbers read from a counter, not a desk, and the interface never competes with the room it sits in.",
      },
      {
        q: "How was Chef4Me Premium designed?",
        a: "As an outcome rather than a feature list: a personalised storefront, business assets and a custom URL, shown in the product itself. Each screen answers what Premium would change for that chef.",
      },
    ],
    next: "brandit",
  },
  {
    slug: "brandit",
    headline: "Brandit: from WhatsApp orders to a store customers can use alone",
    index: "03",
    title: "Brandit",
    display: "Brandit",
    displayAccent: "",
    kind: "Fashion · E-commerce",
    tone: "forest",
    discipline: "Product Design",
    year: "2024",
    client: "Brandit",
    industry: "Fashion",
    role: "UI/UX Design, Visual Design",
    platform: "Website",
    scope: "Design system, store, quote calculator & checkout",
    tagline:
      "An online store that moved a fashion brand's sales from WhatsApp chats to its own website, with browsing, ordering and accounts.",
    summary:
      "Brandit sold almost entirely through WhatsApp, with every order handled by hand in a chat. The brief was a website that brings in traffic, turns enquiries into orders and shows the full range of what Brandit offers, while staying clear, consistent and true to the brand's identity.",
    challenge:
      "Ordering on WhatsApp felt fast, until it wasn't. The store had to save customers time and make the brand look as credible as its clothes.",
    cover: img("brandit", "hero"),
    thumb: "/assets/thumbs/brandit.webp",
    process: [
      {
        label: "Read the threads",
        text: "Every order was a WhatsApp conversation, so the design started by mapping what customers already asked and where the conversation stalled.",
      },
      {
        label: "Build the system first",
        text: "A custom design system (colour scales, Nexa and Poppins, icons, buttons, spacing and grid) came before any page, so every screen after it was assembled, not invented.",
      },
      {
        label: "Answer before they ask",
        text: "Minimum orders, live quotes and named checkout steps put the answers to the usual WhatsApp questions on the screen, where they can still change a decision.",
      },
    ],
    chapters: [
      {
        eyebrow: "Foundation",
        title: "A design system before a single page",
        body:
          "Brandit had a logo and a red, and not much else. Before any page, I built the system the store would run on: a red scale from 50 to 900 with black and white ramps beside it, Nexa for display and Poppins for reading, plus iconography, buttons, spacing, grid and effects. Every screen after this one was assembled from those parts, which is why the store, the hub and the help centre feel like one brand.",
        figures: [
          { src: img("brandit", "colours"), alt: "Brandit colour system: red, black and white scales from 50 to 900" },
          { src: img("brandit", "type"), alt: "Brandit typography: Nexa for headings, Poppins for body text, with the full type scale" },
        ],
        note: "Colour and type, the first two pages of the style guide.",
      },
      {
        eyebrow: "Store",
        title: "Apparel you can read at a glance",
        body:
          "Brandit makes custom merch, so customers arrive with a garment in mind, not a SKU. The apparel page shows every blank as a cut-out on a black circle, from hoodies to caps, and puts the minimum order quantity for each one right underneath. The most common WhatsApp question, how many do I have to order, is answered before anyone asks it.",
        image: img("brandit", "apparel"),
        alt: "Brandit apparel page with garment cut-outs and a minimum order quantity table",
        note: "Every garment, and its minimum order, on one screen.",
      },
      {
        eyebrow: "Pricing",
        title: "A quote calculator instead of a conversation",
        body:
          "On WhatsApp, a price took a back-and-forth about garment, size, print and quantity. The quote calculator turns those questions into fields: pick the garment, set the details and the total updates as you go. Customers can upload their artwork in the same place, so a quote and a design brief arrive together.",
        image: img("brandit", "quote"),
        alt: "Brandit production quote calculator with garment picker, order form and design upload",
        note: "Garment, details and artwork in one form, with the price live.",
      },
      {
        eyebrow: "Checkout",
        title: "A custom order in four named steps",
        body:
          "A custom order has more moving parts than a normal cart: the garment, the design, the delivery details and payment. The order flow names all four up front (product selection, design upload, order details, checkout), shows a live preview of the selected item and keeps the running total in view, so nothing changes between choosing and paying.",
        image: img("brandit", "order"),
        alt: "Brandit custom order screen with a four-step progress bar, item preview and running total",
        note: "Four steps, a live preview and a total that never surprises.",
      },
      {
        eyebrow: "Content",
        title: "Brandit Hub: a reason to come back",
        body:
          "A merch store only gets visited when someone needs merch. Brandit Hub gives people a reason to return between orders: guides on mood boards, colour and starting a clothing line, with search, categories and tags. Articles share the store's typography and rounded image shapes, so reading feels like part of the brand rather than a bolted-on blog.",
        figures: [
          { src: img("brandit", "blog-index"), alt: "Brandit Hub blog index with a hero, search and featured posts" },
          { src: img("brandit", "post"), alt: "An opened Brandit Hub article about choosing a colour palette for a clothing line" },
        ],
        note: "The hub index and an opened article.",
      },
      {
        eyebrow: "Support",
        title: "An Assist Centre built from the brand's own shapes",
        body:
          "Support pages are usually where a brand gives up. The Assist Centre uses the same arched and circular image shapes as the store to route people to the four things they come for: launching a clothing line, FAQs, quick actions to reach the team, and education and training.",
        image: img("brandit", "assist"),
        alt: "Brandit Help and Assist Centre with four arched cards for launchpad, FAQs, quick actions and training",
        note: "Four routes, in the store's own visual language.",
      },
      {
        eyebrow: "Account",
        title: "Favourites that hold their place",
        body:
          "Returning customers save garments and articles as they browse. The account keeps both together, with stock status on each item and a single tap to add it to an order, so a second visit starts where the first one stopped.",
        image: img("brandit", "profile"),
        alt: "Brandit favourites page with saved hoodies and saved blog posts",
        note: "Saved garments and saved reading, side by side.",
      },
      {
        eyebrow: "Details",
        title: "Even the 404 is on brand",
        body:
          "A broken link is still a brand moment. The 404 turns the zero into Brandit's red mark and offers one clear way back, so getting lost never feels like the site is broken.",
        image: img("brandit", "404"),
        alt: "Brandit 404 page with the zero drawn as the brand's red mark",
        note: "One clear way back, in the brand's own type.",
        compact: true,
      },
    ],
    quote:
      "Building a full e-commerce site taught me that cutting features and polishing the core flows has the biggest business impact.",
    outcomes: [
      {
        label: "Self-service",
        text: "Manual DM conversations transformed into a storefront that lets customers explore, decide and shop on their own.",
      },
      {
        label: "Confidence",
        text: "Clear pricing, shipping and payment details remove the hesitation that used to end in an abandoned chat.",
      },
      {
        label: "Identity",
        text: "A visual system drawn from Brandit's own DNA, carried consistently from homepage to checkout.",
      },
    ],
    faqs: [
      {
        q: "Why move Brandit off WhatsApp?",
        a: "Every WhatsApp order was a conversation someone had to have. A storefront lets customers browse, see prices and check out on their own, while keeping the warmth of the original relationship.",
      },
      {
        q: "How did the design keep Brandit's personality?",
        a: "The visual language came from the brand's own DNA: soft curves, confident colour and a calm layout. That system travelled from the homepage to product pages, account and checkout.",
      },
      {
        q: "What changed at checkout?",
        a: "A single page with a persistent order summary, visible shipping costs and familiar payment options. Nothing arrives as a surprise between the cart and the confirmation.",
      },
    ],
    next: "chef4me-web",
  },
  {
    slug: "chef4me-web",
    headline: "Chef4me Web: finding a chef without downloading an app",
    index: "04",
    title: "Chef4me Web App",
    display: "Chef4me",
    displayAccent: "Web",
    kind: "Food · User Web App",
    tone: "cream",
    discipline: "Product Design",
    year: "2024",
    client: "Chef4me",
    industry: "Food & Hospitality",
    role: "UI/UX Design",
    platform: "Web App",
    scope: "Discovery, profiles, chat & account",
    tagline:
      "A web version of Chef4me that anyone can use without signing up: find a chef, customise an order and check out.",
    summary:
      "The web app is where visitors and members find and book chefs. The aim was to remove the barriers of the mobile app, so people can do everything without downloading anything, and fewer of them drop off before they order. Search covers chef name, cuisine, availability and distance.",
    challenge:
      "A mobile app asks for commitment before it gives value. The web experience had to give value first, and make signing up feel like a choice, not a toll.",
    cover: img("chef-web", "hero"),
    thumb: "/assets/thumbs/chef-web.webp",
    process: [
      {
        label: "Remove the download",
        text: "The first job was letting someone evaluate a chef before creating an account, so signing up became a choice rather than a toll.",
      },
      {
        label: "Search like a craving",
        text: "People arrive with a dish, a budget or a date. Search covers chef name, cuisine, availability and distance, not database categories.",
      },
      {
        label: "Let the profile decide",
        text: "Photos, reviews, bio and menu sit together, so the choice can be made without a conversation.",
      },
    ],
    chapters: [
      {
        eyebrow: "Access",
        title: "Open by default",
        body:
          "No download and no account wall. Visitors land straight in the marketplace, with cuisines, chefs, availability and prices in view. Everything the app can do, the web can do, so a first-time visitor can judge the product in seconds.",
        image: img("chef-web", "access"),
        alt: "Chef4me web marketplace with search, cuisine categories and chef listings",
        note: "The marketplace is the home page: no wall between the visitor and the first chef.",
      },
      {
        eyebrow: "Discovery",
        title: "Search that matches intent",
        body:
          "People don't browse chefs by category; they arrive with a craving, a budget or a date. Search covers name, cuisine, availability and distance, and the filters stay out of the way until they are needed.",
        image: img("chef-web", "search"),
        alt: "Chef4me web search with filter, cuisine categories and chef cards",
        note: "One search field, six cuisines and the shortlist underneath.",
      },
      {
        eyebrow: "Connection",
        title: "The chef profile at the centre",
        body:
          "The chef profile is where people decide. It had to feel welcoming to customers and give chefs room to show their story and their work. Photos, reviews, bios and the menu sit together, so a customer can trust the chef and take the next step.",
        image: img("chef-web", "profile"),
        alt: "Chef4me web storefront with a chef's menu and a dish detail panel",
        note: "A chef's menu, story and order panel in one continuous page.",
      },
      {
        eyebrow: "Continuity",
        title: "Chat that keeps the thread",
        body:
          "Order a meal, hire a chef or request a quote: the built-in chat keeps every request and detail in one thread, filtered by hires, quotes and orders, so nothing gets lost between the first message and the final confirmation.",
        image: img("chef-web", "chat"),
        alt: "Chef4me web chat with conversations filtered by hire, quote and order",
        note: "Each conversation is tagged with the request it belongs to.",
      },
      {
        eyebrow: "Follow-through",
        title: "Reviews that remember the order",
        body:
          "A review is easiest to write when you are reminded what you had. Reviews list every completed meal order, hire and quote with the dish, date and chef attached, so leaving feedback is one button rather than a search through past orders.",
        image: img("chef-web", "reviews"),
        alt: "Chef4me web reviews page listing a meal order, a wedding hire and a quote, each with an Add a Review button",
        note: "Every finished job, ready to review.",
      },
      {
        eyebrow: "Account",
        title: "A dietary profile, so the chef doesn't have to ask",
        body:
          "Preferences, allergies and dietary restrictions live on the customer's profile and travel with every order and quote. A chef sees them before cooking, and the customer never repeats them in chat.",
        image: img("chef-web", "account"),
        alt: "Chef4me web profile with contact details and a dietary profile for preferences, allergies and restrictions",
        note: "Said once, carried into every order.",
      },
      {
        eyebrow: "States",
        title: "Empty states that point somewhere",
        body:
          "A new account has no orders, no quotes and no reviews. Each empty screen gets its own illustration and one action (place an order, request a quote), so the first visit leads somewhere instead of ending on a blank page.",
        image: img("chef-web", "quotes-empty"),
        alt: "Chef4me web quotes page empty state with an illustration and a Request a Quote button",
        note: "Nothing here yet, and the next step to change that.",
        compact: true,
      },
    ],
    quote:
      "In the end it came down to trust. Photos, reviews and bios together give a customer the confidence to book.",
    outcomes: [
      {
        label: "Entry",
        text: "A frictionless way into Chef4me for people who aren't ready to install an app.",
      },
      {
        label: "Discovery",
        text: "Search and filters built around how people actually choose a chef, not how a database is organised.",
      },
      {
        label: "Trust",
        text: "Chef profiles that carry story, proof and personality in one place.",
      },
    ],
    faqs: [
      {
        q: "Why build a web app when Chef4me already had a mobile app?",
        a: "The mobile app asks for a download before it gives any value. The web experience lets a first-time visitor evaluate chefs, prices and availability immediately, and treat signing up as a choice rather than a toll.",
      },
      {
        q: "How does search work in the Chef4me web app?",
        a: "People arrive with a craving, a budget or a date, not a category. Search covers chef name, cuisine, availability and proximity, with filters that stay out of the way until they are needed.",
      },
      {
        q: "What did the chef profile have to do?",
        a: "Carry trust. Photos, reviews, bios and the menu sit together so a customer can decide without a conversation, while the chat keeps the thread once they do want to talk.",
      },
    ],
    next: "bubble",
  },
  {
    slug: "bubble",
    headline: "Bubble: one source of truth for a law firm's cases",
    index: "05",
    title: "Bubble",
    display: "Bubble",
    displayAccent: "",
    kind: "Law · Web App",
    tone: "violet",
    discipline: "Product Design",
    year: "2023",
    client: "Personal project",
    industry: "Legal",
    role: "UI/UX Design",
    platform: "Web App",
    scope: "Cases, stages, evidence, tasks & reports",
    tagline:
      "A legal case management platform that keeps Nigerian lawyers, documents and deadlines in sync with the judicial process.",
    summary:
      "In Nigeria's legal industry, many lawyers still manage cases, documents and communication across WhatsApp threads, email and handwritten notes. That means poor collaboration, missed deadlines and knowledge that leaves when a person does. Bubble is a case-management web app that brings civil and criminal matters into one system lawyers can trust. It was one of my first big products: I adopted Google's Material You as the foundation so I could spend my time on the legal workflow instead of reinventing buttons.",
    challenge:
      "Lawyers work in teams, but their tools don't. Visibility, ownership and deadlines all live in different places.",
    cover: "/assets/thumbs/bubble.webp",
    thumb: "/assets/thumbs/bubble.webp",
    process: [
      {
        label: "Watch a chamber work",
        text: "Cases, documents and deadlines were traced through the threads and notes lawyers already use, before any screen was drawn.",
      },
      {
        label: "Start from Material You",
        text: "Material You gave me tested components, tonal colour and states to build on. I tuned it into a calm blue legal palette and spent the effort on the workflow instead.",
      },
      {
        label: "Make the deadline visible",
        text: "Tasks roll into a calendar tied to court stages, and the home view answers one question: what needs me today?",
      },
    ],
    chapters: [
      {
        eyebrow: "Home",
        title: "What needs me today?",
        body:
          "A lawyer opens Bubble on a busy morning with one question. Home answers it with three cards: cases by status (active, pending, closed, dismissed), tasks by status, and the next court event with its date, time and courtroom. Below, a pinned case shows its progress, and a single table switches between Cases and Tasks so the day's work is one click from the overview.",
        figures: [
          { src: "/assets/bubble/home-cases.webp", alt: "Bubble home with case, task and upcoming event cards above a table of cases with their stage and adjournment date" },
          { src: "/assets/bubble/dash-tasks.webp", alt: "Bubble home switched to the tasks table, each task linked to its case and deadline" },
        ],
        note: "The same home, switched between Cases and Tasks.",
      },
      {
        eyebrow: "Stages",
        title: "Cases that follow the judicial process",
        body:
          "A matter is not a kanban card. Every case moves through numbered stages that mirror the court process, from pleadings to judgment. Inside a stage, each step carries its own countdown (21 days left, 42 days left), its start and end dates, and actions to mark it complete, skip, attach files or pause the timer. The case's documents sit beside the stage they belong to.",
        image: "/assets/bubble/stages.webp",
        alt: "Bubble case stage view for pleadings, with countdowns, step actions and the case documents alongside",
        note: "Stages, deadlines and documents in one view of the case.",
      },
      {
        eyebrow: "Intake",
        title: "A new case folder in three steps",
        body:
          "Opening a matter used to mean a new WhatsApp group and a folder on someone's laptop. In Bubble it is a guided three-step flow: case details, documents and files, then review. The first question, civil or criminal, decides which fields follow, so nobody fills in what doesn't apply.",
        image: "/assets/bubble/new-case.webp",
        alt: "Bubble new case folder dialog, step one of three, asking whether the case is civil or criminal",
        note: "Case type first, so the rest of the form fits the matter.",
      },
      {
        eyebrow: "Evidence",
        title: "An evidence box, not a shared drive",
        body:
          "Evidence is the part of a case that most often gets lost. Each case has its own Evidence Box: drop files in, sort them into folders such as financial documents and witness statements, and see who added each file and when. Section-level locks on the case overview stop anyone from editing settled details by accident.",
        figures: [
          { src: "/assets/bubble/evidence.webp", alt: "Bubble Evidence Box with a drop zone, folders and file cards showing size, date and sender" },
          { src: "/assets/bubble/edit-case.webp", alt: "Bubble edit case overview dialog with a locked section and editable case fields" },
        ],
        note: "Evidence by folder, and case details that lock once settled.",
      },
      {
        eyebrow: "Reporting",
        title: "Progress you can read",
        body:
          "Each case has a live report, and the Reports view compares matters side by side: progress bars by case and status, and a breakdown by case type (contract disputes, torts, divorce, equitable claims, personal injury, property). Problems show up early instead of when a client asks.",
        image: "/assets/bubble/reports-v2.webp",
        alt: "Bubble reports with progress bars for each case and charts by case type",
        note: "Case-level detail, rolled up into a firm-wide view.",
      },
    ],
    quote:
      "Bubble was one of my first big products. Starting from Material You taught me that a good system frees you to spend your time on the problem, not the buttons.",
    outcomes: [
      {
        label: "Centralised",
        text: "Cases, documents, tasks and conversation consolidated into one place instead of scattered channels.",
      },
      {
        label: "Accountable",
        text: "Ownership and access designed around real legal teams, with a visible trail of who did what.",
      },
      {
        label: "Foresighted",
        text: "Reporting that surfaces delays across cases before they turn into missed court dates.",
      },
    ],
    faqs: [
      {
        q: "Why does legal case management need its own product in Nigeria?",
        a: "Many chambers still run on WhatsApp threads, email and handwritten notes, so documents, ownership and deadlines live in different places. Bubble centralises civil and criminal matters into a single system.",
      },
      {
        q: "How does Bubble handle access and permissions?",
        a: "Every matter has roles attached to it. Peers co-manage a case, responsibilities are assigned explicitly, and access can be restricted so a junior can prepare without seeing everything.",
      },
      {
        q: "How are deadlines connected to a case?",
        a: "Tasks carry deadlines, priorities and next actions tied to a case stage, and roll into a calendar that follows court schedules. The home view answers one question: what needs me today?",
      },
    ],
    next: "securecomply",
  },
  {
    slug: "securecomply",
    headline: "SecureComply: a compliance workspace that says what to do next",
    // Headline numbers, all taken from the outcomes and chapters below.
    stats: [
      { value: "1,570+", label: "screens across desktop and mobile" },
      { value: "61k", label: "prototype interactions" },
      { value: "100%", label: "of staging's features kept" },
      { value: "4.79:1", label: "main button contrast, up from 2.63:1" },
    ],
    index: "06",
    title: "SecureComply",
    display: "Secure",
    displayAccent: "Comply",
    kind: "Compliance · Web Platform",
    tone: "teal",
    discipline: "Product Design",
    year: "2026",
    client: "Vernovi Cyber",
    industry: "Cybersecurity & Compliance",
    role: "Product Design, Research & Design System",
    platform: "Web, desktop & mobile",
    scope: "Assessment, onboarding, workspace & audit",
    tagline:
      "A compliance workspace that tells a team of one what to do next, from the free assessment to the day the auditor arrives.",
    summary:
      "Nigerian fintechs answer to several regulators at once, and most do it with one person and a spreadsheet: six frameworks across twelve spreadsheets, 93 controls in ISO 27001 alone, each one needing evidence. SecureComply is Vernovi's compliance platform, and I redesigned it end to end over five weeks, from the free assessment that brings people in to the programme they work in every day.",
    challenge:
      "The product added work instead of removing it. Six frameworks, twelve spreadsheets, and a next step that was never on screen.",
    cover: "/assets/securecomply/hero.webp",
    thumb: "/assets/thumbs/securecomply.webp",
    process: [
      {
        label: "Five passes before any screens",
        text: "A product walk as a customer, a staging audit of every screen, the regulators (CBN, NDPA, ISO 27001, PCI DSS), how Vanta, Drata and Secureframe onboard, and weekly reviews with the founder and engineering lead.",
      },
      {
        label: "Write the rules down",
        text: "Five principles decided every screen: answers before questions, one next step, write once and count everywhere, never a zero, and the same screen for every role.",
      },
      {
        label: "Build one system for 1,570 screens",
        text: "Figma variables and conditions carried those rules across frameworks, roles and plans, and every weekly review was checked against them.",
      },
    ],
    chapters: [
      {
        eyebrow: "Assessment",
        title: "A free assessment that feels like progress",
        body:
          "Most people meet SecureComply through the free assessment, so it had to earn their trust before asking for a sign-up. One question at a time, with the domain and requirement it comes from, keyboard shortcuts for each answer, and room to explain in your own words. A ring on the left fills as you go, and every domain shows how much is left, so 30 questions read as a short path, not a test.",
        image: img("securecomply", "assessment"),
        alt: "SecureComply free assessment asking about an information security policy, with progress by domain",
        note: "One question, its source, and how far you have come.",
      },
      {
        eyebrow: "Onboarding",
        title: "Show what people have done, not what they owe",
        body:
          "The first version was rejected in a design review for being text-heavy and intimidating. I rebuilt it around one idea: show people what they have already done, not what they still owe. The company lookup had already found the headquarters, the industry and the team size, so those arrive filled in to confirm rather than type. Each step is named, six fit in one sitting, and Frameworks is the only one that has to happen now. Skipping is allowed: a skipped step becomes a Finish setting up card on Home, with the time it takes, never a zero.",
        image: img("securecomply", "onboarding"),
        alt: "SecureComply onboarding asking about the organisation, with answers already filled in",
        note: "Facts from the company lookup arrive filled in, ready to confirm rather than type.",
      },
      {
        eyebrow: "Smart Match",
        title: "Drop in what you already have",
        body:
          "Every team arrives with policies, certificates and registers already written. Smart Match lets them drop those files in during onboarding: SecureComply reads each one, matches it to the controls it covers, and fills in answers and evidence for review. Nothing is final until a person accepts it, and the step says so on screen, so automation reads as help, not as a black box.",
        image: img("securecomply", "smart-match"),
        alt: "SecureComply Smart Match onboarding step with a file drop zone and three short explanations",
        note: "Write once, count everywhere, starting from day one.",
      },
      {
        eyebrow: "Home",
        title: "What should I do today?",
        body:
          "A compliance lead does not open the product to browse. She opens it to find out what needs her. Home answers that on one screen: one number for how protected the company is, the three actions that would protect it most, and what changed this week. Every action carries its owner and what it is worth, so the queue reads as a plan instead of a list of alarms.",
        image: img("securecomply", "home"),
        alt: "SecureComply home screen with a protection score, ranked next actions and the week's changes",
        note: "One number, three ranked actions, and the week's changes.",
      },
      {
        eyebrow: "Controls",
        title: "The worst screen in the product",
        body:
          "Controls is where a compliance team spends its day, and on staging it was one long table: every framework, every control, every status, in the same undifferentiated list. It now opens on the framework being worked on, with the score, what is passing, failing or not assessed, and only the controls that belong to that person. The question itself asks one thing at a time, split into Questions, Evidence and Activity, so answering no longer means scrolling a wall of fields.",
        compare: {
          before: {
            src: img("securecomply", "controls-before"),
            alt: "The old SecureComply controls table: every framework and control in one long list",
          },
          after: {
            src: img("securecomply", "controls-after"),
            alt: "The rebuilt controls screen with a framework rail, the score and the person's own controls",
          },
        },
        note: "One table for everything, and the screen that replaced it.",
      },
      {
        eyebrow: "Gaps",
        title: "From a list of failures to a plan",
        body:
          "A gap list tells you what is wrong. It does not tell you what to do. Each gap now shows the points it would add to the score, the specific action that closes it and who owns it, ordered by how much it moves the number. Uploading one log can be worth more than answering ten questions, and the screen says so before anyone starts.",
        compare: {
          before: {
            src: img("securecomply", "gaps-before"),
            alt: "The old gaps screen: failures grouped by cause, with no next step",
          },
          after: {
            src: img("securecomply", "gaps-after"),
            alt: "The rebuilt gaps screen with each fix ranked by the points it adds to the score",
          },
        },
        note: "The grouped list, and the ranked plan that replaced it.",
      },
      {
        eyebrow: "Queue",
        title: "One queue for everything that needs a person",
        body:
          "Evidence requests, suggested matches, approvals and audit actions used to live in four places. The Queue brings them into one list with four numbers on top (open, in progress, mine, overdue), grouped by when they are due, and every row ends in the one action it needs: fix, upload, review.",
        image: img("securecomply", "queue"),
        alt: "SecureComply queue with open, in progress, mine and overdue counts and tasks grouped by due date",
        note: "Every row ends in its next action.",
      },
      {
        eyebrow: "Mobile",
        title: "Checking and approving on the move",
        body:
          "Compliance does not only happen at a desk. Every sign-up, assessment and onboarding screen has a mobile twin, plus Home and notifications, so an approver can clear a queue from a phone. Form text is 16px so Safari does not zoom, tap targets are at least 40px, and primary buttons run full width. Status never relies on colour: every state carries text and an icon, and the main button moved from 2.63:1 to 4.79:1 contrast to pass WCAG 2.2 AA.",
        image: img("securecomply", "mobile"),
        alt: "Three SecureComply mobile screens: onboarding, home and notifications",
        note: "Onboarding, Home and approvals, built as mobile twins rather than a separate app.",
      },
    ],
    quote:
      "At 1,500 screens, consistency came from written rules, not from checking each frame.",
    outcomes: [
      {
        label: "Scale",
        text: "1,570+ screens across desktop and mobile, 61k prototype interactions, and four roles and plans designed on every screen.",
      },
      {
        label: "Continuity",
        text: "100% of staging's features kept, so the redesign simplified the product without becoming a different one.",
      },
      {
        label: "Access",
        text: "WCAG 2.2 AA designed in from the start: status carried by text and icon, labelled fields and a main button that passes contrast.",
      },
    ],
    faqs: [
      {
        q: "What did the research change?",
        a: "Five passes before any screens: a product walk as a customer, a staging audit of every screen, the regulators (CBN, NDPA, ISO 27001 and PCI DSS), how Vanta, Drata and Secureframe onboard and report, and weekly reviews with the founder and engineering lead. The findings were consistent: the lookup already knew the company and onboarding asked again, scores were everywhere and the next step was nowhere, teams wrote the same evidence once per framework, and long forms made setup feel like failing.",
      },
      {
        q: "How did you keep 1,500 screens consistent?",
        a: "With written rules rather than taste. Five principles decided every screen: answers before questions, one next step, write once and count everywhere, never a zero, and the same screen for every role. Figma variables and conditions carried those rules across themes and plans, and each weekly review was checked against them.",
      },
      {
        q: "What was the hardest decision?",
        a: "Keeping everything the staging build could do. Cutting features would have been easier to call simplification, but teams were already using them. The redesign had to remove the work around the features, not the features themselves.",
      },
    ],
    next: "chef4me-user",
  },
];

// Work that exists but is not a case study yet. Rendered as a card that never
// links anywhere: the hover states the status instead of promising a page.
export const upcoming = [
  {
    slug: "motion-01",
    track: "motion",
    mark: "signature",
    index: "01",
    title: "Motion case study",
    display: "Motion",
    displayAccent: "Study",
    kind: "Motion · Case study",
    year: "2026",
    status: "In production",
    note: "The first motion case study is in production. It lands here, process and all, when it's ready.",
    blurb:
      "Each motion piece arrives as a full case study: the brief, the storyboard, the tools and the thinking behind every frame.",
  },
];

// Chef4me Web is the user-facing web app: its own project, distinct from the
// chef dashboard and the mobile user app.
export const projects = catalogue;

const trackOf = (item) => item.track || "product";
export const projectsIn = (track) => projects.filter((p) => trackOf(p) === track);
export const upcomingIn = (track) => upcoming.filter((u) => trackOf(u) === track);

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug) => {
  const project = getProject(slug);
  return getProject(project?.next) ?? projects[0];
};
