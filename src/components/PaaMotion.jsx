import { useEffect, useRef, useState } from "react";

// The Premier Alpha Associates mark, traced from the identity's master
// artwork. Two shapes: the forward-facing alpha and its counter, the bowl of
// the P. The coordinates share one 897 x 547 box.
const ALPHA = "M792 144 675 0H444L325 147 206 0H0l221 275L0 547h208l326-402z";
const COUNTER = "M897 274 794 147 587 402H328l118 145h231z";

// A band whose leading edge runs at the mark's 51-degree diagonal. It starts
// just left of the mark and is slid across it in CSS to wipe the mark in.
const WIPE = "-2000,-100 0,-100 -608,650 -2600,650";

const PINE = "#0D2B26";
const PAPER = "#F2F0EA";
const GREEN = "#3FA37A";

// Plays only while on screen, so a long page never runs loops nobody sees.
function useInView() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, on];
}

// "The alpha turns and finds the P": the alpha wipes in along its own
// diagonal, the green counter slides in from the lower left, the wordmark
// rises and the pillars fade in.
function Reveal() {
  return (
    <svg viewBox="0 0 1600 900" role="img" aria-label="Premier Alpha Associates logo reveal">
      <rect width="1600" height="900" fill={PINE} />
      <defs>
        <clipPath id="paa-wipe">
          <polygon className="paa-wipe" points={WIPE} />
        </clipPath>
      </defs>
      <g transform="translate(575 190) scale(0.5)">
        <g className="paa-r-mark">
          <g clipPath="url(#paa-wipe)">
            <path d={ALPHA} fill={PAPER} />
          </g>
          <path className="paa-r-counter" d={COUNTER} fill={GREEN} />
        </g>
      </g>
      <g className="paa-r-word" fill={PAPER} textAnchor="middle" fontFamily="Geist, system-ui, sans-serif">
        <text x="800" y="610" fontSize="78" fontWeight="500" letterSpacing="-1.5">
          Premier Alpha
        </text>
        <text x="800" y="664" fontSize="25" fontWeight="500" letterSpacing="15">
          ASSOCIATES
        </text>
      </g>
      <text
        className="paa-r-motto"
        x="800"
        y="770"
        fill={GREEN}
        textAnchor="middle"
        fontFamily="Geist, system-ui, sans-serif"
        fontSize="20"
        letterSpacing="6"
      >
        VISION · STRENGTH · OPPORTUNITIES
      </text>
    </svg>
  );
}

// Outline and fill: a thin line draws the whole mark, an angled wipe fills
// it, the line steps away and the mark gives a small nod.
function Outline() {
  return (
    <svg viewBox="0 0 1600 900" role="img" aria-label="Premier Alpha Associates mark drawn in outline, then filled">
      <rect width="1600" height="900" fill={PINE} />
      <defs>
        <clipPath id="paa-fill">
          <polygon className="paa-fillwipe" points={WIPE} />
        </clipPath>
      </defs>
      <g transform="translate(463 245) scale(0.75)">
        <g className="paa-o-mark">
          <g clipPath="url(#paa-fill)">
            <path d={ALPHA} fill={PAPER} />
            <path d={COUNTER} fill={GREEN} />
          </g>
          <g className="paa-o-line" fill="none" stroke={PAPER} strokeWidth="4" strokeLinejoin="round">
            <path d={ALPHA} pathLength="1" />
            <path d={COUNTER} pathLength="1" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function PaaMotion({ kind }) {
  const [ref, on] = useInView();
  return (
    <div ref={ref} className={`paa-motion paa-motion--${kind}${on ? " is-playing" : ""}`}>
      {kind === "paa-outline" ? <Outline /> : <Reveal />}
    </div>
  );
}
