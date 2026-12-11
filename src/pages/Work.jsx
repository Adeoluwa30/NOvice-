import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Reveal from "../components/Reveal";
import Closing from "../components/Closing";
import Lightbox from "../components/Lightbox";
import { SoonCard, WorkCard } from "../components/WorkCard";
import { projectsIn, upcomingIn } from "../data/projects";
import { behanceGallery, graphicPractice, graphics } from "../data/graphics";
import { WORK_TABS, workTabFor } from "../data/work";
import { pageMeta } from "../data/meta";
import { brandSchema, graphicsSchema, motionSchema, workSchema } from "../data/schema";
import { usePageMeta } from "../hooks/usePageMeta";

function ProductTab() {
  return (
    <div className="cards">
      {projectsIn("product").map((project, i) => (
        <WorkCard project={project} eager={i < 2} key={project.slug} />
      ))}
    </div>
  );
}

function GraphicsTab() {
  const [campaign, setCampaign] = useState("All");
  const [open, setOpen] = useState(null);

  const campaigns = useMemo(() => {
    const counts = new Map();
    graphics.forEach((piece) => counts.set(piece.campaign, (counts.get(piece.campaign) || 0) + 1));
    return [{ name: "All", count: graphics.length }, ...Array.from(counts, ([name, count]) => ({ name, count }))];
  }, []);

  const shown = campaign === "All" ? graphics : graphics.filter((piece) => piece.campaign === campaign);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by campaign">
        {campaigns.map((item) => (
          <button
            key={item.name}
            type="button"
            className="filter"
            aria-pressed={campaign === item.name}
            onClick={() => setCampaign(item.name)}
          >
            {item.name}
            <span className="filter__count">{item.count}</span>
          </button>
        ))}
      </div>

      <div className="masonry">
        {shown.map((piece, i) => (
          <div className="masonry__item" key={piece.title}>
            <button type="button" className="masonry__button" onClick={() => setOpen(piece)}>
              <span className="masonry__media">
                <img
                  src={piece.small}
                  srcSet={`${piece.small} 760w, ${piece.src} 1500w`}
                  sizes="(max-width: 640px) 100vw, 360px"
                  width={piece.width}
                  height={piece.height}
                  alt={piece.alt}
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
              </span>
              <span className="masonry__caption">
                <span>{piece.title}</span>
                <span>{piece.client}</span>
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginTop: 56 }}>
        <div className="card">
          <h3>Commissions</h3>
          <p>
            Flyers and posters, the identity an event runs on, and the social run before and after.
            Send the date, the audience and what has to be on it, and I&apos;ll come back with a
            scope and a price.
          </p>
          <ul className="card__tags">
            {graphicPractice.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="btns" style={{ marginTop: 20 }}>
            <Link to="/contact?topic=graphics" className="btn">
              Start a brief
            </Link>
          </div>
        </div>
        <div className="card">
          <h3>The full archive</h3>
          <p>
            Every piece, including the ones not shown here, lives on Behance with the campaigns
            they belong to.
          </p>
          <div className="btns" style={{ marginTop: 20 }}>
            <a className="btn btn--ghost" href={behanceGallery} target="_blank" rel="noreferrer">
              Open Behance
              <span className="btn__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>

      {open && (
        <Lightbox
          title={open.title}
          kind={`${open.category} · ${open.client}`}
          note={open.note}
          onClose={() => setOpen(null)}
        >
          <img src={open.src} alt={open.alt} width={open.width} height={open.height} />
        </Lightbox>
      )}
    </>
  );
}

function MotionTab() {
  const studies = projectsIn("motion");
  const soon = upcomingIn("motion");

  return (
    <div className="cards">
      {studies.map((project) => (
        <WorkCard project={project} key={project.slug} />
      ))}
      {soon.map((item) => (
        <SoonCard item={item} key={item.slug} />
      ))}
      {studies.length + soon.length < 2 && (
        <Reveal className="card motion-note">
          <p className="kicker">How these are told</p>
          <h3>Every motion piece here is a case study, not just a clip.</h3>
          <p>
            The brief and the story it had to tell, the storyboard and the first rough cuts, the
            tools it was made in and the decisions behind the timing of every frame.
          </p>
        </Reveal>
      )}
    </div>
  );
}

function BrandTab() {
  return (
    <div className="cards">
      {projectsIn("brand").map((project, i) => (
        <WorkCard project={project} eager={i < 2} key={project.slug} />
      ))}
    </div>
  );
}

const pad = (value) => String(value).padStart(2, "0");

const tabs = {
  product: {
    meta: pageMeta.work,
    schema: () => workSchema(pageMeta.work),
    count: pad(projectsIn("product").length),
    title: "Selected work",
    lede: "Five case studies, five different problems, each designed end to end: the research, the flows, the interface and the details that make it feel finished.",
    Content: ProductTab,
  },
  graphics: {
    meta: pageMeta.graphics,
    schema: () => graphicsSchema(pageMeta.graphics),
    count: pad(graphics.length),
    title: "Graphic design",
    lede: "Campaign art, identity, packaging and print: the pieces that give a product a voice before it says a word.",
    Content: GraphicsTab,
  },
  motion: {
    meta: pageMeta.motion,
    schema: () => motionSchema(pageMeta.motion),
    count: projectsIn("motion").length ? pad(projectsIn("motion").length) : "Soon",
    title: "Motion design",
    lede: "Interfaces that explain themselves and brand moments that land in a few seconds, each told from the first storyboard to the final frame.",
    Content: MotionTab,
  },
  brand: {
    meta: pageMeta.branding,
    schema: () => brandSchema(pageMeta.branding),
    count: pad(projectsIn("brand").length),
    title: "Brand identity",
    lede: "Identities built from one idea outward: the mark, colour and type, then every pack, card, sign and post the brand has to live on.",
    Content: BrandTab,
  },
};

export default function Work() {
  const { pathname } = useLocation();
  const active = (workTabFor(pathname) || WORK_TABS[0]).id;
  const tab = tabs[active];
  usePageMeta(tab.meta.title, tab.meta.description, { schema: tab.schema() });
  const { Content } = tab;

  return (
    <>
      <header className="wrap head">
        <p className="crumb">Projects · 2022 to 2026</p>
        <h1 className="h1">{tab.title}</h1>
        <p className="lede">{tab.lede}</p>
        <nav className="tabs work-tabs" aria-label="Project types">
          {WORK_TABS.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              aria-current={item.id === active ? "page" : undefined}
            >
              {item.label}
              <span className="tabs__count">{tabs[item.id].count}</span>
            </Link>
          ))}
        </nav>
      </header>

      <section className="wrap work-body">
        <Content />
      </section>

      <Closing />
    </>
  );
}
