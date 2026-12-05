// How a case study reads in the white edition: a headline and lede, a meta
// row, the hero, optional headline numbers, then sections down a sticky index.
//
// Most studies are built from their existing fields in projects.js (summary,
// challenge, process, chapters, outcomes, faqs). A study with a `story` of its
// own, like Chef4me User below, is written section by section instead.
//
// Text fields accept two marks:
//   **bold**   for a lead-in
//   [[...]]    for a detail still to be confirmed (shown dotted-underlined)

const cs = (name) => `/assets/chef-user-cs/${name}.webp`;

const phone = (name, alt, caption, w = 563, h = 1218, full = false) => ({
  src: cs(name),
  alt,
  caption,
  width: w,
  height: h,
  full,
});

// The Chef4me User study, from the 3 December draft. Details marked [[...]]
// were placeholders in that draft and still need confirming.
export const chef4meUserStory = {
  headline: "Chef4Me: hiring a private chef without the back-and-forth",
  lede:
    "I led the redesign of Chef4Me's customer app so people in Lagos can hire a chef, order chef-made meals, or collect catering quotes for an event, in one app, with the price agreed before anyone starts cooking.",
  crumb: "Case study · Consumer mobile · Marketplace",
  meta: [
    ["Role", "Lead product designer [[(sole designer)]]"],
    ["Team", "[[Founder/PM, 3 engineers, marketing lead]]"],
    ["Timeline", "Jul 2024 – Jul 2025"],
    ["Platform", "iOS and Android"],
    ["Scope", "Research, UX, UI, design system, handoff"],
  ],
  heroPhones: [
    phone("home", "Home screen with Hire, Order and Quote entry points and an ongoing order", "Home: three intents up front"),
    phone("storefront", "Chef Joshua's storefront with availability, rating, distance, specialties and Hire button", "Chef storefront"),
    phone("orders", "Orders list showing status chips and progress bars from order sent to out for delivery", "Order tracking", 375, 1382),
  ],
  stats: [
    { value: "+30%", label: "usability score, v2 to v3, on [[5 core tasks]]" },
    { value: "+15%", label: "daily active users after the redesigned flows shipped" },
    { value: "−70%", label: "design-to-dev handoff time with one shared design language" },
    { value: "655", label: "mobile screens across 31 flows, every state designed" },
  ],
  sections: [
    {
      id: "summary",
      kicker: "Summary",
      blocks: [
        {
          type: "tldr",
          text: "Chef4Me sold three different services (hiring a chef by the hour, ordering chef-made meals, and catering events) but the app treated them like a food-delivery menu. Anything custom moved into chat, where price was negotiated line by line and many requests died. I restructured the app around those three intents, made trust visible before food, turned catering requests into a guided three-step quote, and put an itemised invoice in front of every custom job. Usability scores rose 30% and daily active users rose 15% after launch.",
        },
      ],
    },
    {
      id: "problem",
      kicker: "The problem",
      title: "Three services, one menu, and the hard parts happening in chat",
      blocks: [
        {
          type: "p",
          text: "Chef4Me connects people with independent chefs. Ordering a plate of jollof is simple. Hiring a chef to cook in your home for a week, or catering a 25-person company meeting, is not: dates, guest counts, dietary needs, service style, utensils and budget all change the price.",
        },
        {
          type: "p",
          text: "In the previous version those details had no home in the product. Customers opened a chat, chefs asked the same twenty questions, and the price arrived last. [[Roughly 6 in 10 support chats]] were about price or missing details, and customers who waited more than a day for a price rarely came back.",
        },
        {
          type: "p",
          text: "**The business goal** was to grow higher-value hires and catering jobs without adding support staff. **The user goal** was simpler: know who is coming, what it costs, and when it will happen, before committing.",
        },
      ],
    },
    {
      id: "research",
      kicker: "What we learned",
      title: "People weren't choosing food. They were choosing a person.",
      blocks: [
        {
          type: "p",
          text: "I ran [[10 interviews (6 customers, 4 chefs)]], read through [[200+ support chats]], and reviewed how Take a Chef, Yhangry and local delivery apps handle bookings. Three findings shaped everything after.",
        },
        {
          type: "cards",
          items: [
            {
              title: "Trust comes before taste",
              text: "For a hire, the question was whether a stranger could be trusted in the kitchen. Ratings from people who had never booked the chef carried little weight.",
            },
            {
              title: "Price is the conversation",
              text: "Most chat threads were price negotiation. When the price came late, so did the cancellation.",
            },
            {
              title: "Events are projects",
              text: "A catering request has ten or more variables. Chefs skipped incomplete requests because pricing them meant a long back-and-forth.",
            },
          ],
        },
      ],
    },
    {
      id: "strategy",
      kicker: "Strategy",
      title: "Three doors, one house",
      blocks: [
        {
          type: "p",
          text: "Hiring, ordering and quoting are different jobs with different logic, so each got its own flow. Everything around them stayed shared: navigation, vocabulary, components, payments and the order timeline. A customer should feel they are using one app that happens to do three things.",
        },
        { type: "diagram", name: "three-doors" },
      ],
    },
    {
      id: "decisions",
      kicker: "Key decisions",
      title: "Four decisions that did most of the work",
      blocks: [
        {
          type: "decision",
          n: 1,
          title: "Lead with intent, not inventory",
          blocks: [
            {
              type: "p",
              text: "The old home screen was a feed of dishes, which told customers this was a delivery app. The new home opens with three large choices, Hire, Order and Quote, followed by anything already in progress. Explore holds browsing by chef, restaurant, market and cuisine.",
            },
            {
              type: "phones",
              items: [
                phone("home", "Home screen", "Intent first, ongoing order second"),
                phone("explore", "Explore screen with chefs, local markets, restaurants, supermarkets and cuisines", "Explore for browsing", 450, 1696),
              ],
            },
            {
              type: "tradeoff",
              text: "a dish feed gets more taps on day one. We gave up some impulse ordering to make hires and quotes, the higher-value jobs, findable in one tap.",
            },
          ],
        },
        {
          type: "decision",
          n: 2,
          title: "Make trust visible before food",
          blocks: [
            {
              type: "p",
              text: "Customers verify with a live photo during setup; it can be skipped, but a hire can't be confirmed until it's done. Chef storefronts lead with the person: availability, rating, distance, specialties, service types and hourly rate. Reviews can only be left by customers who have actually booked or ordered from that chef, so every rating comes from a real job.",
            },
            {
              type: "phones",
              items: [
                phone("verification", "Image verification step during profile setup", "Verification during setup"),
                phone("select-chef", "Select chef list with large chef portraits, distance and hourly rate", "Chefs shown as people"),
                phone("reviews", "About chef screen with reviews, orders and quotes counts and a prompt to rate after a booking", "Reviews only after a real job"),
              ],
            },
          ],
        },
        {
          type: "decision",
          n: 3,
          title: "Turn a catering request into a guided quote",
          blocks: [
            {
              type: "p",
              text: "Instead of a chat or one long form, a quote request is three short steps (event details, food, quote settings) and a review. Each screen asks for one kind of decision. Dietary restrictions come from the customer's saved diet profile, so they never type them twice.",
            },
            {
              type: "flow",
              label: "Quote request steps",
              items: [
                "Event name and type",
                "Guests and age range",
                "Date and time",
                "Location",
                "Budget",
                "Dishes and dietary needs",
                "Service style",
                "Public or private",
                "Review and send",
              ],
              highlight: 5,
            },
            {
              type: "p",
              text: "A **public** request goes to several chefs so the customer can compare offers; a **private** one goes to a chef they already trust. Chefs see a response countdown, and requests nobody answers expire on their own with a notification, so customers are never left waiting on silence.",
            },
            {
              type: "phones",
              items: [
                phone("quote-food", "Quote step 2: food, with dishes and dietary restrictions", "Step 2 of 3: food"),
                phone("quote-detail", "A sent quote request with all event details, dishes, dietary restrictions and service info", "What the chef receives", 375, 1821, true),
                phone("quote-sent", "Confirmation that the quote request was sent to selected chefs", "Clear next step after sending"),
              ],
            },
            {
              type: "tradeoff",
              text: "nine inputs is more work than a chat message. We kept every field because complete requests got priced on the first reply, and made it lighter with smart defaults, saved diet data and a review screen instead of fewer questions.",
            },
          ],
        },
        {
          type: "decision",
          n: 4,
          title: "No cooking before an agreed invoice",
          blocks: [
            {
              type: "p",
              text: "Every custom job produces an itemised invoice from the chef: ingredients, quantities and costs. The customer accepts it, then pays from their wallet or card. Orders then move through one visible timeline, from order sent to invoice, cooking, and delivery, and a one-time delivery code confirms the handoff.",
            },
            {
              type: "phones",
              items: [
                phone("invoice", "Itemised invoice from Chef Lockwood with accept invoice and pay button", "Itemised invoice, accepted before paying"),
                phone("orders", "Order list with status chips and delivery code", "One timeline for every order type", 375, 1382),
              ],
            },
          ],
        },
      ],
    },
    {
      id: "iteration",
      kicker: "Iteration",
      title: "The profile took three tries",
      blocks: [
        {
          type: "p",
          text: "The profile looks minor, but in a marketplace it is the customer's side of trust: chefs decide whether to accept a job partly on who is asking.",
        },
        {
          type: "iteration",
          items: [
            {
              src: cs("profile-v1"),
              alt: "Profile iteration 1: an editable form",
              title: "v1: a form",
              text: "The profile opened in edit mode. It worked for updating an address and did nothing to introduce the customer.",
            },
            {
              src: cs("profile-v2"),
              alt: "Profile iteration 2: read-only with a dietary profile showing Not Set",
              title: "v2: read first",
              text: "Added the diet profile, but new accounts were a wall of “Not set”, which read as broken in testing.",
            },
            {
              src: cs("profile-v3"),
              alt: "Profile iteration 3: photo-led identity card with verified badge",
              title: "v3: an identity card",
              text: "Photo first, a verified badge both sides can see, and empty fields turned into one-line prompts.",
            },
          ],
        },
      ],
    },
    {
      id: "states",
      kicker: "Edge cases",
      title: "Every empty, failed and destructive state was designed",
      blocks: [
        {
          type: "p",
          text: "Engineers shouldn't have to guess what an empty basket looks like. I designed first-use, empty, loading, no-internet, location-off, guest-mode and force-update states for each flow, and wrote the consequence into every destructive action.",
        },
        {
          type: "states",
          items: [
            { src: cs("empty-basket"), alt: "Empty basket state", caption: "Empty basket points back to Explore" },
            { src: cs("empty-quotes"), alt: "No quote requests state", caption: "No quotes yet: one clear action" },
            { src: cs("quote-delete"), alt: "Delete quote confirmation dialog", caption: "Deleting says what you lose" },
            { src: cs("location"), alt: "Location step in profile setup with skip", caption: "Location is skippable, not a wall" },
          ],
        },
      ],
    },
    {
      id: "system",
      kicker: "System and handoff",
      title: "One design language across three products",
      blocks: [
        {
          type: "p",
          text: "The customer app, the chef web app and the customer web app share one component library: Be Vietnam Pro for type, Chef4Me orange reserved for primary actions and status, and a small set of cards, chips, sheets and progress patterns. Each flow lives in its own Figma section with annotated states and “what happens when” notes for engineering.",
        },
        {
          type: "p",
          text: "That structure is what cut handoff time by 70%: engineers stopped asking which screen was current, and edge cases arrived designed instead of discovered in QA.",
        },
        {
          type: "figure",
          src: cs("quote-flow-map"),
          alt: "Figma overview of the quote request flow: step 1 event details, step 2 food, step 3 quote settings, review",
          width: 998,
          height: 325,
          tight: true,
        },
      ],
    },
    {
      id: "results",
      kicker: "Results",
      title: "What changed",
      blocks: [
        {
          type: "list",
          items: [
            "**Usability score up 30%** from v2 to v3 in moderated tests on [[5 core tasks with 8 participants]].",
            "**Daily active users up 15%** in the [[8 weeks]] after the redesigned flows shipped, across 1,000+ active users.",
            "**Handoff time down 70%** once every flow shipped with states and annotations.",
            "**Price agreed before cooking** for every custom job, through the invoice step rather than chat.",
          ],
        },
      ],
    },
    {
      id: "reflection",
      kicker: "Reflection",
      title: "What I'd do differently",
      blocks: [
        {
          type: "list",
          items: [
            "**Instrument the quote funnel from day one.** We added step-level analytics late, so I can't say which of the nine inputs caused the most drop-off.",
            "**Test “public request” wording earlier.** Some testers read “public” as visible to everyone, not sent to several chefs. “Send to multiple chefs” would have been clearer.",
            "**Use real chef content sooner.** Placeholder rates and addresses hid layout problems that real Lagos data would have shown in week one.",
          ],
        },
      ],
    },
  ],
};

// Media for one chapter of a study built from projects.js.
function chapterMedia(chapter) {
  if (chapter.compare) {
    return [{ type: "compare", ...chapter.compare, note: chapter.note }];
  }
  if (chapter.video) {
    return [{ type: "video", video: chapter.video, label: chapter.alt || chapter.title, note: chapter.note }];
  }
  if (chapter.figures) {
    // Wide screens that need full width: one figure each, the note on the last.
    return chapter.figures.map((figure, i) => ({
      type: "figure",
      src: figure.src,
      alt: figure.alt,
      note: i === chapter.figures.length - 1 ? chapter.note : undefined,
      tight: true,
    }));
  }
  if (chapter.images) {
    return [{ type: "duo", items: chapter.images, note: chapter.note }];
  }
  if (chapter.image) {
    return [
      {
        type: "figure",
        src: chapter.image,
        alt: chapter.alt,
        note: chapter.note,
        compact: chapter.compact,
        // Full product screenshots: a thin plate, so the screen stays large.
        tight: true,
      },
    ];
  }
  return chapter.note ? [{ type: "note", text: chapter.note }] : [];
}

const counted = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// The study as the case-study page reads it.
export function storyFor(project) {
  if (project.story) return project.story;

  const decisions = project.chapters || [];
  const sections = [
    {
      id: "overview",
      kicker: "Overview",
      title: project.challenge,
      blocks: [{ type: "tldr", text: project.summary }],
    },
  ];

  if (project.process?.length) {
    sections.push({
      id: "process",
      kicker: "How I worked",
      title: "How the work was done",
      blocks: [
        {
          type: "cards",
          numbered: true,
          items: project.process.map((step) => ({ title: step.label, text: step.text })),
        },
      ],
    });
  }

  if (decisions.length) {
    sections.push({
      id: "decisions",
      kicker: "Key decisions",
      title: `${counted[decisions.length] || decisions.length} decisions that shaped the ${project.track === "motion" ? "film" : "product"}`,
      blocks: decisions.map((chapter, i) => ({
        type: "decision",
        n: i + 1,
        eyebrow: chapter.eyebrow,
        title: chapter.title,
        blocks: [{ type: "p", text: chapter.body }, ...chapterMedia(chapter)],
      })),
    });
  }

  if (project.outcomes?.length) {
    sections.push({
      id: "results",
      kicker: "Results",
      title: "What changed",
      blocks: [
        {
          type: "list",
          items: project.outcomes.map((item) => `**${item.label}.** ${item.text}`),
        },
        ...(project.quote ? [{ type: "quote", text: project.quote }] : []),
      ],
    });
  }

  if (project.faqs?.length) {
    sections.push({
      id: "questions",
      kicker: "Questions",
      title: "About this project",
      blocks: [{ type: "qa", items: project.faqs }],
    });
  }

  const meta = [
    ["Role", project.role],
    ["Client", project.client],
    ["Year", project.year],
    ["Platform", project.platform],
    ["Scope", project.scope],
  ];
  if (project.tools?.length) meta.push(["Tools", project.tools.join(", ")]);

  return {
    headline: project.headline || project.title,
    lede: project.tagline,
    crumb: `Case study · ${project.kind}`,
    meta,
    cover: { src: project.cover, alt: `${project.title}, ${project.kind.toLowerCase()} case study` },
    stats: project.stats,
    sections,
  };
}
