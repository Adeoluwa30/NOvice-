import { useEffect, useRef, useState } from "react";

// The intro is the brand mark animation and nothing else: 3.5s, portrait, drawn
// on near-black. The video carries its own background, so the loader wears the
// same one and the frame has no visible edge.
const DURATION = 3500;

export default function Loader({ onDone }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);
  const videoRef = useRef(null);

  const finish = (instant = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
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

    const fade = requestAnimationFrame(() => setVisible(true));
    // A slow or blocked video file must not trap anyone on a black screen.
    const timer = window.setTimeout(() => finish(), DURATION + 1200);

    const skip = () => finish(true);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);

    return () => {
      cancelAnimationFrame(fade);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      document.body.classList.remove("is-locked");
    };
  }, []);

  return (
    <div
      className={`loader ${leaving ? "is-leaving" : ""} ${visible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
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
  );
}
