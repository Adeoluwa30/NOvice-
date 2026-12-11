import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import PaaMotion from "./PaaMotion";

// The case-study layout for brand identity work: a picture-led page in the
// way brands are shown on Behance. Big statement, a few facts, then numbered
// chapters that are almost all imagery. Data lives in src/data/brands.js.

const pad = (n) => String(n).padStart(2, "0");

function Picture({ item, sizes = "(max-width: 1180px) 100vw, 1120px", eager = false }) {
  return (
    <img
      src={item.src}
      srcSet={item.small ? `${item.small} 1000w, ${item.src} ${item.width}w` : undefined}
      sizes={item.small ? sizes : undefined}
      width={item.width}
      height={item.height}
      alt={item.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

function Caption({ text }) {
  return text ? <figcaption className="bs-caption">{text}</figcaption> : null;
}

function BrandBlock({ block }) {
  switch (block.type) {
    case "image":
      return (
        <Reveal as="figure" className={`bs-figure bs-figure--${block.frame || "plain"}`}>
          <div className="bs-media" style={block.bg ? { background: block.bg } : undefined}>
            <Picture item={block} />
          </div>
          <Caption text={block.caption} />
        </Reveal>
      );

    case "grid":
      return (
        <Reveal as="figure" className="bs-figure">
          <div className={`bs-grid bs-grid--${block.cols || 2}`}>
            {block.items.map((item) => (
              <div className="bs-media" key={item.src}>
                <Picture
                  item={item}
                  sizes={block.cols === 3 ? "(max-width: 760px) 100vw, 370px" : "(max-width: 760px) 100vw, 550px"}
                />
              </div>
            ))}
          </div>
          <Caption text={block.caption} />
        </Reveal>
      );

    case "palette":
      return (
        <Reveal className="bs-palette" role="list" aria-label="Colour palette">
          {block.colours.map((colour) => (
            <div
              className="bs-swatch"
              role="listitem"
              key={colour.hex}
              style={{ background: colour.hex, color: colour.ink }}
            >
              <span className="bs-swatch__name">{colour.name}</span>
              <span className="bs-swatch__hex">{colour.hex}</span>
              <span className="bs-swatch__role">{colour.role}</span>
            </div>
          ))}
        </Reveal>
      );

    case "words":
      return (
        <Reveal
          className="bs-words"
          style={{ background: block.tone.bg, color: block.tone.ink, "--bs-words-accent": block.tone.accent }}
        >
          <p className="bs-words__label">{block.label}</p>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      );

    case "motion":
      return (
        <Reveal as="figure" className="bs-figure">
          <div className="bs-media">
            <PaaMotion kind={block.kind} />
          </div>
          <Caption text={block.caption} />
        </Reveal>
      );

    default:
      return null;
  }
}

export default function BrandStudy({ project, next, nextPosition, total, backTo }) {
  const brand = project.brand;

  return (
    <article className={`case brand-study case--${project.slug}`} style={{ "--bs-bg": brand.theme.bg, "--bs-ink": brand.theme.ink }}>
      <header className="wrap head bs-head">
        <p className="crumb">
          <Link to={backTo} className="crumb__back">
            Work
          </Link>
          {` / Branding / ${project.title}`}
        </p>
        <h1 className="h1 h1--xl">{project.headline}</h1>
        <p className="lede">{project.tagline}</p>
      </header>

      <div className="wrap">
        <figure className="bs-hero">
          <Picture item={brand.hero} eager />
        </figure>
      </div>

      <section className="wrap bs-intro">
        <Reveal>
          <p className="bs-statement">{brand.statement}</p>
        </Reveal>
        <div className="bs-intro__grid">
          <Reveal>
            <p className="bs-intro__text">{brand.intro}</p>
          </Reveal>
          <Reveal as="dl" className="bs-facts">
            {brand.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
        <nav className="bs-toc" aria-label="Chapters">
          {brand.sections.map((section, i) => (
            <a href={`#${section.id}`} key={section.id}>
              <span>{pad(i + 1)}</span>
              {section.label}
            </a>
          ))}
        </nav>
      </section>

      {brand.sections.map((section, i) => (
        <section className="wrap bs-chapter" id={section.id} key={section.id}>
          <Reveal className="bs-chapter__head">
            <p className="bs-chapter__n">
              <span>{pad(i + 1)}</span>
              {section.label}
            </p>
            <div>
              <h2 className="h2">{section.title}</h2>
              {section.text && <p className="bs-chapter__text">{section.text}</p>}
            </div>
          </Reveal>
          <div className="bs-chapter__body">
            {section.blocks.map((block, j) => (
              <BrandBlock block={block} key={j} />
            ))}
          </div>
        </section>
      ))}

      <div className="wrap">
        <Reveal className="next">
          <div>
            <p className="crumb" style={{ margin: "0 0 8px" }}>
              {`Next brand study · ${pad(nextPosition)} of ${pad(total)}`}
            </p>
            <Link className="next__link" to={`/work/${next.slug}`}>
              {`${next.title} →`}
            </Link>
          </div>
          <Link to={backTo} className="link">
            All branding
            <span className="link__arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
