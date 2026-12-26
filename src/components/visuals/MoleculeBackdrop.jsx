// Abstract fused-ring molecule used as a decorative background element.
export default function MoleculeBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Fused ring core */}
        <path d="M202 150 176 195 124 195 98 150 124 105 176 105Z" />
        <path d="M202 150 254 150 280 195 254 240 202 240 176 195Z" />
        <path d="M98 240 124 195 176 195 202 240 176 285 124 285Z" />
        <path d="M124 285 98 330 46 330 20 285 46 240 98 240Z" />

        {/* Inner double-bond hints */}
        <path d="M116 154 132 128M189 164 165 164M210 164 244 214" strokeWidth="1.2" opacity="0.55" />
        <path d="M262 164 271 196 254 224" strokeWidth="1.2" opacity="0.55" />
        <path d="M92 286 60 286M116 266 136 274" strokeWidth="1.2" opacity="0.55" />

        {/* Substituent branches */}
        <path d="M124 105 124 66 92 48" />
        <path d="M124 66 152 46" />
        <path d="M98 150 58 150 38 126" />
        <path d="M58 150 36 166" />
        <path d="M254 150 288 108 288 68" />
        <path d="M288 108 326 108" />
        <path d="M280 195 324 195" />
        <path d="M176 285 176 328" />
        <path d="M46 330 46 370" />
      </g>

      <g fill="currentColor">
        <circle cx="92" cy="48" r="5.5" />
        <circle cx="152" cy="46" r="4.5" />
        <circle cx="38" cy="126" r="5" />
        <circle cx="36" cy="166" r="4" />
        <circle cx="288" cy="68" r="5.5" />
        <circle cx="326" cy="108" r="4.5" />
        <circle cx="324" cy="195" r="5" />
        <circle cx="176" cy="328" r="5.5" />
        <circle cx="46" cy="370" r="4.5" />
        <circle cx="124" cy="105" r="3.5" />
        <circle cx="176" cy="195" r="3.5" />
        <circle cx="254" cy="240" r="3.5" />
        <circle cx="98" cy="240" r="3.5" />
        <circle cx="124" cy="285" r="3.5" />
      </g>

      <g fill="currentColor" opacity="0.55">
        <circle cx="356" cy="54" r="4" />
        <circle cx="30" cy="76" r="3" />
        <circle cx="366" cy="318" r="5.5" />
        <circle cx="242" cy="360" r="3" />
        <circle cx="22" cy="392" r="2.4" />
        <circle cx="330" cy="248" r="2.6" />
      </g>
    </svg>
  );
}
