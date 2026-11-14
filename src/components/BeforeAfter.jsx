import { useState } from "react";

/**
 * One screen at a time, at full width, toggled between the old and new version.
 *
 * Side-by-side pairs halved the width of two dense product screens, which made
 * both unreadable. A single large frame with an explicit Before/After switch
 * keeps the comparison without shrinking the evidence.
 */
export default function BeforeAfter({ before, after, note }) {
  const [showAfter, setShowAfter] = useState(false);
  const stage = showAfter ? after : before;

  return (
    <figure className="compare">
      <div className="compare__bar">
        <span className="compare__state">
          <span className={`compare__dot ${showAfter ? "is-after" : ""}`} aria-hidden="true" />
          {showAfter ? "After" : "Before"}
        </span>
        <div className="compare__switch" role="group" aria-label="Switch between before and after">
          <button
            type="button"
            className="compare__option"
            aria-pressed={!showAfter}
            onClick={() => setShowAfter(false)}
          >
            Before
          </button>
          <button
            type="button"
            className="compare__option"
            aria-pressed={showAfter}
            onClick={() => setShowAfter(true)}
          >
            After
          </button>
        </div>
      </div>

      <button
        type="button"
        className="compare__stage"
        onClick={() => setShowAfter((value) => !value)}
        aria-label={`${showAfter ? "Showing the after screen. Show the before screen" : "Show the after screen"}`}
      >
        <span className="compare__stack">
          <img
            className={`compare__img ${showAfter ? "is-hidden" : ""}`}
            src={before.src}
            alt={before.alt}
            loading="lazy"
            decoding="async"
            draggable="false"
            aria-hidden={showAfter}
          />
          <img
            className={`compare__img ${showAfter ? "" : "is-hidden"}`}
            src={after.src}
            alt={after.alt}
            loading="lazy"
            decoding="async"
            draggable="false"
            aria-hidden={!showAfter}
          />
        </span>
        {/* The hint only exists while the after screen is unseen: once it has
            been looked at, the switch above is the control. */}
        {!showAfter && (
          <span className="compare__hint">
            Click to see the after
            <span aria-hidden="true">→</span>
          </span>
        )}
        <span className="compare__caption" aria-hidden="true">
          {stage === after ? "After" : "Before"}
        </span>
      </button>

      {note && <figcaption className="compare__note">{note}</figcaption>}
    </figure>
  );
}
