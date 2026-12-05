// Inline text with two marks: **bold** and [[still to confirm]].
//
// The pieces alternate text and element, never two strings side by side, so
// the prerendered markup and the hydrated tree always split text the same way.
const MARK = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g;

export default function Rich({ text }) {
  if (!text) return null;
  return text
    .split(MARK)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("[[")) {
        return (
          <span key={i} className="tbc" title="To confirm">
            {part.slice(2, -2)}
          </span>
        );
      }
      return part;
    });
}
