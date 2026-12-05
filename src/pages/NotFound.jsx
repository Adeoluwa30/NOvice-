import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found", undefined, { robots: "noindex, follow" });

  return (
    <section className="wrap head" style={{ minHeight: "60vh" }}>
      <p className="crumb">404</p>
      <h1 className="h1 h1--xl">This page doesn&apos;t exist.</h1>
      <p className="lede">The work, the story and the contact details are all one click away.</p>
      <div className="btns" style={{ marginTop: 32 }}>
        <Link to="/" className="btn">
          Back home
        </Link>
        <Link to="/work" className="btn btn--ghost">
          See the work
        </Link>
      </div>
    </section>
  );
}
