import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Closing from "../components/Closing";
import { biography, experience, principles, site, stats, strengths, tools } from "../site";
import { pageMeta } from "../data/meta";
import { aboutSchema } from "../data/schema";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta(pageMeta.about.title, pageMeta.about.description, {
    schema: aboutSchema(pageMeta.about),
  });

  return (
    <>
      <section className="wrap head about-hero">
        <div>
          <p className="crumb">{`About · ${site.location}`}</p>
          <h1 className="h1 h1--xl">Avid product &amp; motion designer.</h1>
          <p className="lede">
            I design the whole product: the research and the flows, the interface, the system
            underneath it, the brand that sits on top and the motion that brings it to life.
          </p>
          <div className="prose">
            <p>{biography}</p>
          </div>

          <dl className="facts">
            <div>
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{site.availability}</dd>
            </div>
            <div>
              <dt>Designing since</dt>
              <dd>2022, 3+ years and counting</dd>
            </div>
            <div>
              <dt>Works</dt>
              <dd>Remote or on-site, worldwide (WAT, UTC+1)</dd>
            </div>
            <div>
              <dt>Industries</dt>
              <dd>Food, fashion, law, cybersecurity, services</dd>
            </div>
            <div>
              <dt>Toolkit</dt>
              <dd>{tools.map((tool) => tool.name).join(", ")}</dd>
            </div>
          </dl>
        </div>

        <figure className="hero__portrait">
          <img
            src="/assets/portrait-1100.webp"
            srcSet="/assets/portrait-700.webp 700w, /assets/portrait-1100.webp 1100w, /assets/portrait-1400.webp 1400w"
            sizes="(max-width: 860px) 280px, 420px"
            width="1400"
            height="1874"
            alt="Portrait of Adeoluwa Adeoye, product designer in Lagos"
            decoding="async"
          />
          <figcaption>
            <span>Lagos, NG</span>
            <span>2026</span>
          </figcaption>
        </figure>
      </section>

      <div className="wrap">
        <div className="stats" aria-label="At a glance">
          {stats.map((item) => (
            <div className="stat" key={item.label}>
              <b>{item.value}</b>
              <span>{`${item.label} · ${item.note}`}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <p className="kicker">What I&apos;m good at</p>
          <h2 className="h2">Strengths</h2>
          <ul className="chips">
            {strengths.map((item) => (
              <li className="chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="kicker">Journey</p>
              <h2 className="h2">Five roles, 3+ years</h2>
            </div>
            <Link to="/work" className="link">
              See the work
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

      <section className="section section--tight">
        <div className="wrap">
          <p className="kicker">Toolkit</p>
          <h2 className="h2">What the work is made in</h2>
          <div className="grid-3">
            {tools.map((tool) => (
              <Reveal className="card" key={tool.name}>
                <span className="card__n">{tool.kind}</span>
                <h3>{tool.name}</h3>
                <p>{tool.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <p className="kicker">How I work</p>
          <h2 className="h2">Three principles</h2>
          <div className="grid-3">
            {principles.map((item) => (
              <Reveal className="card" key={item.title}>
                <span className="card__n">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
