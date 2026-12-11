import { useEffect, useState } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollBar from "./components/ScrollBar";
import { useLenis } from "./hooks/useLenis";
import { workTabFor } from "./data/work";

// Each page is its own chunk, resolved before hydration (see registry.jsx).
import { PageView } from "./pages/registry";

// The three Projects tabs are one page: moving between them swaps the tab
// content in place instead of remounting the page.
const pageKeyFor = (pathname) => (workTabFor(pathname) ? "/work" : pathname);

export default function App() {
  // The custom scrollbar reads the window, so it only exists after mount and
  // never in the prerendered markup.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const location = useLocation();
  useLenis();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {mounted && <ScrollBar />}
      <Nav />

      <main id="main" key={`page-${pageKeyFor(location.pathname)}`}>
        <Routes location={location}>
          <Route path="/" element={<PageView name="Home" />} />
          <Route path="/work" element={<PageView name="Work" />} />
          <Route path="/work/graphics" element={<PageView name="Work" />} />
          <Route path="/work/motion" element={<PageView name="Work" />} />
          <Route path="/work/branding" element={<PageView name="Work" />} />
          <Route path="/work/:slug" element={<PageView name="Project" />} />
          {/* Graphics lives under Projects. Vercel answers the old URL with a
              permanent redirect; this covers the dev server and in-app links. */}
          <Route path="/graphics" element={<Navigate to="/work/graphics" replace />} />
          <Route path="/about" element={<PageView name="About" />} />
          <Route path="/contact" element={<PageView name="Contact" />} />
          <Route path="*" element={<PageView name="NotFound" />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
