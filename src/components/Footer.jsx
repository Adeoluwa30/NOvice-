import { Link } from "react-router-dom";
import { credentia, site } from "../site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div>
            <p className="foot__name">{site.name}</p>
            <p>{`${site.headline}. ${site.location}, working remotely worldwide.`}</p>
          </div>

          <div>
            <p className="foot__title">Site</p>
            <ul className="foot__list">
              <li>
                <Link to="/work">Work</Link>
              </li>
              <li>
                <Link to="/work/graphics">Graphics</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="foot__title">Elsewhere</p>
            <ul className="foot__list">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={credentia.href} target="_blank" rel="noreferrer">
                  Credentia
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot__base">
          <span>{`© ${new Date().getFullYear()} ${site.name}`}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </footer>
  );
}
