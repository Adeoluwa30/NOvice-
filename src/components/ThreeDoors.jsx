// Chef4me's strategy as a picture: three flows (Hire, Order, Quote) feeding
// one shared layer. Drawn in SVG so it stays sharp and its text is real text.
export default function ThreeDoors() {
  return (
    <figure
      className="diagram"
      role="img"
      aria-label="Diagram: Hire, Order and Quote flows each lead into one shared layer of trust, invoice and payment, and order tracking"
    >
      <svg viewBox="0 0 880 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fontSize="15" fontWeight="600" fill="#111">
          <rect x="20" y="20" width="250" height="96" rx="18" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <text x="44" y="56">Hire</text>
          <text x="44" y="82" fontWeight="400" fill="#5b5b5b" fontSize="13">
            Book a chef by the hour or day
          </text>
          <rect x="315" y="20" width="250" height="96" rx="18" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <text x="339" y="56">Order</text>
          <text x="339" y="82" fontWeight="400" fill="#5b5b5b" fontSize="13">
            Buy chef-made meals and menus
          </text>
          <rect x="610" y="20" width="250" height="96" rx="18" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <text x="634" y="56">Quote</text>
          <text x="634" y="82" fontWeight="400" fill="#5b5b5b" fontSize="13">
            Get catering offers for an event
          </text>
        </g>
        <g stroke="#111" strokeWidth="1.5" fill="none">
          <path d="M145 116 V160 Q145 176 161 176 H420" />
          <path d="M440 116 V176" />
          <path d="M735 116 V160 Q735 176 719 176 H460" />
        </g>
        <rect x="20" y="196" width="840" height="84" rx="18" fill="#111" />
        <g fill="#fff" fontSize="14">
          <text x="48" y="232" fontWeight="600">
            Shared layer
          </text>
          <text x="48" y="256" fill="#c9c9c9" fontSize="13">
            Verified profiles · Storefronts and reviews · Itemised invoice · Wallet and payment · One order timeline
          </text>
        </g>
        <circle cx="440" cy="176" r="6" fill="#d1052f" />
      </svg>
    </figure>
  );
}
