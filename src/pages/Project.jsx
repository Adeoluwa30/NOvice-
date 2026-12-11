import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import Rich from "../components/Rich";
import Closing from "../components/Closing";
import BrandStudy from "../components/BrandStudy";
import { Block, Phones } from "../components/Blocks";
import { getNextProject, getProject, projectsIn } from "../data/projects";
import { storyFor } from "../data/story";
import { projectMeta } from "../data/meta";
import { ogImageFor, projectSchema } from "../data/schema";
import { usePageMeta } from "../hooks/usePageMeta";

// Highlights the section being read in the sticky index. Starts on the first
// section so the prerendered markup and the first client render agree.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function NotFoundStudy() {
  return (
    <section className="head">
      <div className="wrap">
        <p className="crumb">404</p>
        <h1 className="h1">This case study isn&apos;t here.</h1>
        <p className="lede">It may have moved. Everything else is one click away.</p>
        <div className="btns" style={{ marginTop: 28 }}>
          <Link to="/work" className="btn">
            See all work
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);
  const meta = project ? projectMeta(project) : { title: "Project not found" };
  usePageMeta(meta.title, meta.description, {
    type: "article",
    image: ogImageFor(project),
    schema: project ? projectSchema(project, meta) : undefined,
  });

  // Brand identity studies use their own picture-led layout, not the story.
  const isBrand = project?.track === "brand";
  const story = project && !isBrand ? storyFor(project) : null;
  const ids = story ? story.sections.map((section) => section.id) : [];
  const active = useActiveSection(ids);

  if (!project) return <NotFoundStudy />;

  const next = getNextProject(project.slug);
  const track = project.track || "product";
  const backTo = { motion: "/work/motion", brand: "/work/branding" }[track] || "/work";
  const inTrack = projectsIn(track);
  const nextPosition = inTrack.findIndex((p) => p.slug === next.slug) + 1;
  const pad = (n) => String(n).padStart(2, "0");

  if (isBrand) {
    return (
      <>
        <BrandStudy
          project={project}
          next={next}
          nextPosition={nextPosition}
          total={inTrack.length}
          backTo={backTo}
        />
        <Closing />
      </>
    );
  }

  return (
    <article className={`case case--${project.slug}`}>
      <header className="wrap head">
        <p className="crumb">
          <Link to={backTo} className="crumb__back">
            Work
          </Link>
          {` / ${story.crumb.replace(/^Case study · /, "")}`}
        </p>
        <h1 className="h1">{story.headline}</h1>
        <p className="lede">{story.lede}</p>

        <dl className="meta">
          {story.meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <Rich text={value} />
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap">
        {story.heroPhones ? (
          <Phones items={story.heroPhones} hero />
        ) : (
          <figure className="plate plate--flush case-cover">
            <img src={story.cover.src} alt={story.cover.alt} fetchPriority="high" decoding="async" />
          </figure>
        )}

        {story.stats?.length ? (
          <div className="stats case-stats" aria-label="Outcomes">
            {story.stats.map((stat) => (
              <div className="stat" key={stat.value + stat.label}>
                <b>{stat.value}</b>
                <span>
                  <Rich text={stat.label} />
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="wrap layout">
        <nav className="index" aria-label="Sections">
          {story.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "is-on" : undefined}
            >
              {section.kicker}
            </a>
          ))}
        </nav>

        <div>
          {story.sections.map((section) => (
            <section className="cs-section" id={section.id} key={section.id}>
              <p className="kicker">{section.kicker}</p>
              {section.title && <h2 className="h2">{section.title}</h2>}
              {section.blocks.map((block, i) => (
                <Block block={block} key={i} />
              ))}
            </section>
          ))}
        </div>
      </div>

      <div className="wrap">
        <Reveal className="next">
          <div>
            <p className="crumb" style={{ margin: "0 0 8px" }}>
              {`Next case study · ${pad(nextPosition)} of ${pad(inTrack.length)}`}
            </p>
            <Link className="next__link" to={`/work/${next.slug}`}>
              {`${next.title} →`}
            </Link>
          </div>
          <Link to={backTo} className="link">
            All work
            <span className="link__arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </Reveal>
      </div>

      <Closing />
    </article>
  );
}
