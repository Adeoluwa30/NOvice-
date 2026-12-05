import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { site } from "../site";

// The ask at the foot of every page: one sentence, the email, one button.
export default function Closing({ title = "Have a product that needs a designer?" }) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="closing">
          <div>
            <p className="kicker">Contact</p>
            <h2 className="h2">{title}</h2>
            <p className="muted">{site.availabilityNote}</p>
          </div>
          <div className="closing__side">
            <a className="closing__mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <Link to="/contact" className="btn">
              Start a conversation
              <span className="btn__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
