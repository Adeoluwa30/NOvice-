import { useEffect, useRef, useState } from "react";

// The intro is the brand mark animation: 3.5s, portrait, drawn on near-black.
// The video carries its own background, so the loader wears the same one and
// the frame has no visible edge.
const DURATION = 3500;

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);
  const videoRef = useRef(null);

  const finish = (instant = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
    setProgress(100);
    setLeaving(true);
    window.setTimeout(() => onDone(), instant ? 700 : 950);
  };

  useEffect(() => {
    document.body.classList.add("is-locked");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish(true);
      return undefined;
    }

    // Muted autoplay is allowed everywhere, but a battery saver can still
    // reject it, and the intro has to end either way.
    const video = videoRef.current;
    if (video) {
      const played = video.play();
      if (played && typeof played.catch === "function") played.catch(() => {});
    }

    const start = performance.now();
    let frame;
    const tick = (now) => {
      const raw = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round((1 - Math.pow(1 - raw, 2.2)) * 100));
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);

    // A slow or blocked video file must not trap anyone on a black screen.
    const timer = window.setTimeout(() => finish(), DURATION + 1200);

    const skip = () => {
      if (performance.now() - start > 350) finish(true);
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      document.body.classList.remove("is-locked");
    };
  }, []);

  return (
    <div
      className={`loader ${leaving ? "is-leaving" : ""} ${progress > 6 ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <div className="loader__grid">
        <span>Portfolio</span>
        <span>2026</span>
      </div>

      <div className="loader__center">
        <video
          ref={videoRef}
          className="loader__mark"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/assets/brand/loader-poster.webp"
          onEnded={() => finish()}
        >
          <source src="/assets/brand/loader.webm" type="video/webm" />
          <source src="/assets/brand/loader.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="loader__grid loader__grid--bottom">
        <span>Product &amp; Motion Designer</span>
        <span className="loader__bar" style={{ "--progress": progress / 100 }}>
          <span />
        </span>
        <span className="loader__count">{String(progress).padStart(3, "0")}%</span>
        <span>Lagos, Nigeria</span>
      </div>
    </div>
  );
}
