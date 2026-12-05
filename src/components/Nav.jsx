import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { site } from "../site";

const links = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

// A plain, always-visible header: three short links fit on any phone, so
// there is no menu to open and nothing hidden behind an icon.
export default function Nav() {
  const { pathname } = useLocation();
  const isCurrent = (to) => pathname === to || (to === "/work" && pathname.startsWith("/work/"));

  return (
    <header className="top">
      <div className="wrap top__bar">
        <Link to="/" className="top__brand" aria-label={`${site.name}, home`}>
          <Logo size={26} title="" />
          <span className="top__name">{site.name}</span>
        </Link>

        <nav className="top__links" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isCurrent(link.to) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="top__cta"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
