// Conceptual mechanism schematic — intentionally labelled as an illustration,
// not experimental data or a reported result.
export default function AdsorptionSchematic() {
  return (
    <figure className="relative overflow-hidden rounded-[2rem] border border-ink/5 bg-cream p-5 text-ink shadow-lift sm:p-6">
      <div className="relative flex items-center justify-between gap-3">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-dark">Figure · Schematic</p>
        <span className="rounded-full border border-ink/10 bg-paper/80 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink/50">
          Conceptual only
        </span>
      </div>

      <svg
        viewBox="0 0 460 350"
        role="img"
        aria-labelledby="adsorption-schematic-title adsorption-schematic-desc"
        className="relative mx-auto mt-3 h-auto w-full max-w-[470px]"
      >
        <title id="adsorption-schematic-title">Conceptual schematic of dye adsorption using Cu-doped iron oxide nanoparticles</title>
        <desc id="adsorption-schematic-desc">
          A beaker of water contains dye molecules and a cluster of Cu-doped Fe2O3 nanoparticles. Arrows show dye
          molecules moving toward the nanoparticle surface. This is a conceptual illustration, not experimental data.
        </desc>

        <defs>
          <linearGradient id="ads-liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dcebe5" />
            <stop offset="1" stopColor="#a9c9be" />
          </linearGradient>
          <radialGradient id="ads-np" cx="0.32" cy="0.28" r="0.85">
            <stop offset="0" stopColor="#5d877c" />
            <stop offset="1" stopColor="#173a37" />
          </radialGradient>
          <marker
            id="ads-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 5 0 10Z" fill="#8f4520" />
          </marker>
        </defs>

        {/* Legend */}
        <g fontFamily="'Manrope Variable', sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fill="#102b29" opacity="0.62">
          <g transform="translate(26 24)">
            <circle cx="6" cy="6" r="5" fill="#b85f31" />
            <circle cx="8.5" cy="4" r="2" fill="#fdfbf7" opacity="0.55" />
            <text x="20" y="9.5">DYE MOLECULES</text>
          </g>
          <g transform="translate(26 46)">
            <circle cx="6" cy="6" r="6" fill="url(#ads-np)" />
            <circle cx="7.2" cy="4.8" r="1.7" fill="#f0b38b" />
            <text x="20" y="9.5">Cu–Fe₂O₃ NANOPARTICLES</text>
          </g>
        </g>

        {/* Beaker and water */}
        <path
          d="M154 128H306V284A20 20 0 0 1 286 304H174A20 20 0 0 1 154 284Z"
          fill="url(#ads-liquid)"
          opacity="0.88"
        />
        <path d="M154 128H306" stroke="#fdfbf7" strokeWidth="1.5" opacity="0.8" />
        <path
          d="M142 84H318M154 96V284A20 20 0 0 0 174 304H286A20 20 0 0 0 306 284V96"
          stroke="#102b29"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g stroke="#102b29" strokeWidth="1.4" opacity="0.32" strokeLinecap="round">
          <path d="M288 166H304M288 196H304M288 226H304M288 256H304" />
        </g>

        {/* Dye molecules */}
        <g>
          <g transform="translate(198 164)">
            <g className="ads-dye">
              <circle r="6.5" fill="#b85f31" />
              <circle cx="3" cy="-2.2" r="2.4" fill="#fdfbf7" opacity="0.5" />
            </g>
          </g>
          <g transform="translate(250 152)">
            <g className="ads-dye" style={{ animationDelay: '-1.6s' }}>
              <circle r="5.5" fill="#3f7568" />
              <circle cx="2.6" cy="-1.8" r="2" fill="#fdfbf7" opacity="0.5" />
            </g>
          </g>
          <g transform="translate(280 192)">
            <g className="ads-dye" style={{ animationDelay: '-2.4s' }}>
              <circle r="6.5" fill="#b85f31" />
              <circle cx="3" cy="-2.2" r="2.4" fill="#fdfbf7" opacity="0.5" />
            </g>
          </g>
          <g transform="translate(238 220)">
            <g className="ads-dye" style={{ animationDelay: '-0.8s' }}>
              <circle r="5" fill="#8f4520" />
              <circle cx="2.2" cy="-1.6" r="1.8" fill="#fdfbf7" opacity="0.45" />
            </g>
          </g>
          <g transform="translate(184 214)">
            <g className="ads-dye" style={{ animationDelay: '-3.2s' }}>
              <circle r="6" fill="#3f7568" />
              <circle cx="2.8" cy="-2" r="2.1" fill="#fdfbf7" opacity="0.5" />
            </g>
          </g>
          <g transform="translate(298 236)">
            <g className="ads-dye" style={{ animationDelay: '-4s' }}>
              <circle r="5.5" fill="#b85f31" />
              <circle cx="2.6" cy="-1.8" r="2" fill="#fdfbf7" opacity="0.5" />
            </g>
          </g>
          <g transform="translate(168 250)">
            <g className="ads-dye" style={{ animationDelay: '-2s' }}>
              <circle r="4.5" fill="#3f7568" opacity="0.85" />
            </g>
          </g>
        </g>

        {/* Adsorption arrows */}
        <g
          className="ads-arrow"
          fill="none"
          stroke="#8f4520"
          strokeWidth="1.8"
          strokeLinecap="round"
          markerEnd="url(#ads-arrow)"
          opacity="0.9"
        >
          <path d="M271 202C262 224 250 238 236 248" />
          <path d="M290 242C278 250 266 256 254 261" />
          <path className="ads-flow" d="M247 164C243 190 236 214 228 238" strokeDasharray="4 5" />
        </g>

        {/* Cu-doped Fe2O3 nanoparticle cluster */}
        <g className="ads-np" stroke="#fdfbf7" strokeWidth="1.2" strokeOpacity="0.35">
          <circle cx="192" cy="273" r="16" fill="url(#ads-np)" />
          <circle cx="216" cy="282" r="20" fill="url(#ads-np)" />
          <circle cx="240" cy="268" r="15" fill="url(#ads-np)" />
          <circle cx="208" cy="258" r="12" fill="url(#ads-np)" />
          <circle cx="228" cy="256" r="11" fill="url(#ads-np)" />
          <circle cx="184" cy="260" r="9" fill="url(#ads-np)" />
        </g>
        <g className="ads-copper" fill="#f0b38b">
          <circle cx="198" cy="270" r="2.8" />
          <circle cx="222" cy="278" r="2.5" />
          <circle cx="234" cy="262" r="2.6" />
          <circle cx="209" cy="255" r="2.2" />
          <circle cx="242" cy="272" r="2" />
          <circle cx="187" cy="264" r="1.8" />
          <circle cx="247" cy="260" r="2.2" />
          <circle cx="188" cy="286" r="2" />
        </g>
      </svg>

      <figcaption className="relative mt-4 flex flex-col gap-2 border-t border-ink/10 pt-4 text-xs leading-5 text-ink/55 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span>Dye molecules adsorbing onto Cu-doped Fe₂O₃ nanoparticles in water.</span>
        <span className="shrink-0 font-extrabold uppercase tracking-[0.14em] text-copper-dark">Not experimental data</span>
      </figcaption>
    </figure>
  );
}
