import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Closing from "../components/Closing";
import { WorkCard } from "../components/WorkCard";
import { projectsIn } from "../data/projects";
import { graphics } from "../data/graphics";
import { capabilities, credentia, experience, site, stats } from "../site";
import { homeSchema } from "../data/schema";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta(undefined, undefined, { schema: homeSchema() });
  const studies = projectsIn("product");

  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            {`${site.availability} · ${site.location}, working worldwide`}
          </p>
          <h1 className="h1 h1--xl">
            I design digital products, and the motion that brings them to life.
          </h1>
          <p className="lede">
            {`${site.name}, ${site.headline.toLowerCase()}. Four-plus years and more than ten products, from a legal case-management platform to a 1,570-screen compliance workspace.`}
          </p>
          <div className="btns">
            <Link to="/work" className="btn">
              See the work
              <span className="btn__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link to="/contact" className="btn btn--ghost">
              Get in touch
            </Link>
          </div>
        </div>

        <figure className="hero__portrait">
          <img
            src="/assets/portrait-1100.webp"
            srcSet="/assets/portrait-700.webp 700w, /assets/portrait-1100.webp 1100w, /assets/portrait-1400.webp 1400w"
            sizes="(max-width: 860px) 300px, 480px"
            width="1400"
            height="1874"
            alt="Portrait of Adeoluwa Adeoye, product designer in Lagos"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>
            <span>Lagos, NG</span>
            <span>WAT · UTC+1</span>
          </figcaption>
        </figure>
      </section>

      <div className="wrap">
        <div className="stats" aria-label="At a glance">
          {stats.map((item) => (
            <div className="stat" key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="kicker">Selected work</p>
              <h2 className="h2">Case studies</h2>
            </div>
            <Link to="/work" className="link">
              All projects
              <span className="link__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className="cards">
            {studies.map((project, i) => (
              <WorkCard project={project} eager={i < 2} key={project.slug} />
            ))}
          </div>

          <p className="muted" style={{ marginTop: 32 }}>
            Also in Projects: <Link to="/work/graphics">{`${graphics.length} graphic design pieces`}</Link>, the <Link to="/work/motion">motion work</Link> and <Link to="/work/branding">brand identities</Link>.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="kicker">Services</p>
              <h2 className="h2">What I do</h2>
            </div>
          </div>
          <div className="grid-3">
            {capabilities.map((item) => (
              <Reveal className="card" key={item.title}>
                <span className="card__n">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
                <ul className="card__tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="kicker">Experience</p>
              <h2 className="h2">Where I&apos;ve worked</h2>
            </div>
            <Link to="/about" className="link">
              The full story
              <span className="link__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
          <div className="rows">
            {experience.map((item) => (
              <div className="row" key={`${item.company}-${item.period}`}>
                <span className="row__period">{item.period}</span>
                <span className="row__role">
                  {item.role}
                  <span className="row__company">{item.company}</span>
                </span>
                <span className="row__note">{item.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" id="credentia">
        <div className="wrap">
          <Reveal className="feature">
            <div className="feature__top">
              <span>Currently building</span>
              <span className="feature__live">
                <span className="dot" aria-hidden="true" />
                Live
              </span>
            </div>
            <div>
              <h2 className="feature__title">{credentia.name}</h2>
              <p className="feature__role">{credentia.role}</p>
            </div>
            <div className="feature__body">
              <div>
                <p className="feature__blurb">{credentia.blurb}</p>
                <a className="btn" href={credentia.href} target="_blank" rel="noreferrer">
                  Visit credentia.site
                  <span className="btn__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
              <dl className="feature__facts">
                {credentia.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <Closing />
    </>
  );
}
