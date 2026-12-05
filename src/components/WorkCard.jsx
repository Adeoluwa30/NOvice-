import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import ProjectThumb from "./ProjectThumb";
import SignatureMark from "./SignatureMark";

// A case study as a card: the work on a plate, the words underneath.
export function WorkCard({ project, eager = false }) {
  return (
    <Reveal>
      <Link to={`/work/${project.slug}`} className="wcard">
        <div className="wcard__media">
          <ProjectThumb project={project} eager={eager} sizes="(max-width: 760px) 100vw, 540px" />
        </div>
        <div className="wcard__body">
          <span className="wcard__meta">{`${project.kind} · ${project.year}`}</span>
          <span className="wcard__title">
            {project.title}
            <span className="link__arrow" aria-hidden="true">
              ↗
            </span>
          </span>
          <span className="wcard__text">{project.tagline}</span>
        </div>
      </Link>
    </Reveal>
  );
}

// Work that exists but is not a study yet: never a link, so it never promises
// a page that isn't there.
export function SoonCard({ item }) {
  return (
    <Reveal>
      <article className="wcard wcard--soon" aria-labelledby={`soon-${item.slug}`}>
        <div className="sig-frame">
          <span className="soon-tag">Coming soon</span>
          <SignatureMark />
        </div>
        <div className="wcard__body">
          <span className="wcard__meta">{`${item.kind} · ${item.status}`}</span>
          <h3 className="wcard__title" id={`soon-${item.slug}`}>
            {item.title}
          </h3>
          <span className="wcard__text">{item.blurb}</span>
        </div>
      </article>
    </Reveal>
  );
}
