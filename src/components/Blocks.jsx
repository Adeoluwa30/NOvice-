import Rich from "./Rich";
import ThreeDoors from "./ThreeDoors";
import AutoVideo from "./AutoVideo";
import BeforeAfter from "./BeforeAfter";

const diagrams = { "three-doors": ThreeDoors };

function Phones({ items, hero = false }) {
  return (
    <div className="plate">
      <div className={`phones ${hero ? "phones--hero" : ""}`}>
        {items.map((item, i) => (
          <figure className={`phone ${item.full ? "phone--full" : ""}`} key={`${item.src}-${i}`}>
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading={hero ? "eager" : "lazy"}
              decoding="async"
            />
            {item.caption && <figcaption>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}

export { Phones };

// One content block of a case-study section. See src/data/story.js for the
// shapes each type takes.
export function Block({ block }) {
  switch (block.type) {
    case "tldr":
      return (
        <p className="tldr">
          <Rich text={block.text} />
        </p>
      );

    case "p":
      return (
        <p className="cs-p">
          <Rich text={block.text} />
        </p>
      );

    case "note":
      return <p className="figure-note">{block.text}</p>;

    case "cards":
      return (
        <div className="grid-3 cs-cards">
          {block.items.map((item, i) => (
            <div className="card" key={item.title}>
              {block.numbered && <span className="card__n">{String(i + 1).padStart(2, "0")}</span>}
              <h3>{item.title}</h3>
              <p>
                <Rich text={item.text} />
              </p>
            </div>
          ))}
        </div>
      );

    case "diagram": {
      const Diagram = diagrams[block.name];
      return Diagram ? <Diagram /> : null;
    }

    case "phones":
      return <Phones items={block.items} />;

    case "flow":
      return (
        <ol className="flow" aria-label={block.label}>
          {block.items.map((item, i) => (
            <li key={item} className={i === block.highlight ? "is-on" : undefined}>
              {item}
            </li>
          ))}
        </ol>
      );

    case "tradeoff":
      return (
        <p className="tradeoff">
          <strong>Trade-off: </strong>
          <Rich text={block.text} />
        </p>
      );

    case "figure":
      return (
        <figure className={`cs-figure ${block.compact ? "cs-figure--compact" : ""}`}>
          <div className={`plate ${block.tight ? "plate--tight" : ""}`}>
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          {block.note && <figcaption className="figure-note">{block.note}</figcaption>}
        </figure>
      );

    case "duo":
      return (
        <figure className="cs-figure">
          <div className="plate plate--tight">
            <div className="cs-duo">
              {block.items.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
          {block.note && <figcaption className="figure-note">{block.note}</figcaption>}
        </figure>
      );

    case "video":
      return (
        <figure className="cs-figure">
          <div className="plate">
            <AutoVideo video={block.video} label={block.label} />
          </div>
          {block.note && <figcaption className="figure-note">{block.note}</figcaption>}
        </figure>
      );

    case "compare":
      return <BeforeAfter before={block.before} after={block.after} note={block.note} />;

    case "iteration":
      return (
        <div className="iter">
          {block.items.map((item) => (
            <figure key={item.src}>
              <img src={item.src} alt={item.alt} width="700" height="700" loading="lazy" decoding="async" />
              <figcaption>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      );

    case "states":
      return (
        <div className="states">
          {block.items.map((item) => (
            <figure key={item.src}>
              <img src={item.src} alt={item.alt} width="563" height="1218" loading="lazy" decoding="async" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      );

    case "list":
      return (
        <ul className="clean">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote className="pull">
          <p>{`“${block.text}”`}</p>
          <cite>Adeoluwa Adeoye</cite>
        </blockquote>
      );

    case "qa":
      return (
        <div className="qa">
          {block.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      );

    case "decision":
      return (
        <div className="decision">
          {block.eyebrow && <p className="decision__eyebrow">{block.eyebrow}</p>}
          <h3 className="h3">{`${block.n}. ${block.title}`}</h3>
          {block.blocks.map((child, i) => (
            <Block block={child} key={i} />
          ))}
        </div>
      );

    default:
      return null;
  }
}
