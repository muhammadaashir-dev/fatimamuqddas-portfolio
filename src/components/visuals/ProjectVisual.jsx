// Decorative scientific scenes for each project. They illustrate the technique
// named by each project title — they are not experimental data or results.

const THEMES = {
  ester: {
    accent: '#f0b38b',
    glow: 'rgba(240, 179, 139, 0.28)',
    stage: 'radial-gradient(130% 130% at 22% 10%, #2a4d43 0%, #123239 44%, #07161c 100%)',
  },
  iodine: {
    accent: '#c4b5fd',
    glow: 'rgba(167, 139, 250, 0.3)',
    stage: 'radial-gradient(130% 130% at 78% 8%, #3a2f63 0%, #17203f 46%, #07161c 100%)',
  },
  fingerprint: {
    accent: '#9be3da',
    glow: 'rgba(105, 189, 178, 0.28)',
    stage: 'radial-gradient(130% 130% at 50% 8%, #1e4b53 0%, #0b232c 52%, #07161c 100%)',
  },
  soxhlet: {
    accent: '#f2c879',
    glow: 'rgba(242, 200, 121, 0.26)',
    stage: 'radial-gradient(130% 130% at 30% 88%, #3b3120 0%, #122f34 46%, #07161c 100%)',
  },
  conductometry: {
    accent: '#69bdb2',
    glow: 'rgba(105, 189, 178, 0.3)',
    stage: 'radial-gradient(130% 130% at 20% 18%, #12424a 0%, #0b232c 54%, #07161c 100%)',
  },
};

const STROKE = '#e9f7f3';

function Twinkles({ tone = '#9be3da' }) {
  const dots = [
    [36, 44, 1.6, 0],
    [74, 132, 1.2, 1.1],
    [120, 58, 1.4, 2.2],
    [288, 46, 1.8, 0.6],
    [346, 116, 1.3, 1.7],
    [318, 196, 1.5, 2.9],
    [58, 206, 1.2, 0.9],
    [366, 232, 1.6, 1.4],
    [252, 24, 1.2, 2.4],
    [148, 272, 1.4, 0.3],
  ];

  return (
    <g fill={tone}>
      {dots.map(([cx, cy, r, delay], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={r}
          className="pv-twinkle"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </g>
  );
}

function EsterScene() {
  return (
    <>
      <defs>
        <linearGradient id="pv-ester-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7d7a8" />
          <stop offset="0.55" stopColor="#e2a05e" />
          <stop offset="1" stopColor="#b85f31" />
        </linearGradient>
      </defs>

      <Twinkles tone="#f0b38b" />

      {/* Burette */}
      <g fill="none" stroke={STROKE} strokeLinecap="round">
        <rect x="186" y="16" width="28" height="102" rx="6" fill="rgba(233,247,243,0.06)" strokeOpacity="0.55" strokeWidth="1.6" />
        <rect x="190" y="42" width="20" height="74" rx="3" fill="url(#pv-ester-liquid)" fillOpacity="0.55" stroke="none" />
        <path d="M205 50H211M205 63H211M205 76H211M205 89H211M205 102H211" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M193 118H207L202 132H198Z" fill="rgba(233,247,243,0.14)" strokeOpacity="0.55" strokeWidth="1.5" />
      </g>
      <circle cx="200" cy="136" r="4" fill="#fbe2cf" className="pv-drip" />
      <circle cx="200" cy="136" r="3" fill="#f0b38b" className="pv-drip" style={{ animationDelay: '1.3s' }} />

      {/* Conical flask */}
      <path
        d="M189 152H211V168L250 230Q258 248 238 248H162Q142 248 150 230L189 168Z"
        fill="rgba(233,247,243,0.05)"
        stroke={STROKE}
        strokeOpacity="0.62"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M158 222H242L249 232Q254 246 236 246H164Q146 246 151 232Z"
        fill="url(#pv-ester-liquid)"
        fillOpacity="0.85"
        className="pv-level"
      />
      <ellipse cx="200" cy="222" rx="42" ry="5" fill="#fbe2cf" fillOpacity="0.35" />
      <ellipse cx="200" cy="222" rx="26" ry="5" fill="none" stroke="#fbe2cf" strokeWidth="1" className="pv-ripple" />
      <ellipse cx="200" cy="222" rx="20" ry="4" fill="none" stroke="#fbe2cf" strokeWidth="1" className="pv-ripple" style={{ animationDelay: '1.6s' }} />
      <path d="M190 170H210" stroke={STROKE} strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />

      {/* Ester group motif */}
      <g transform="translate(58 66)">
        <g className="pv-sway">
          <path
            d="M0 0L20 -15M20 -15L46 -9M46 -9L68 5M45 -12L43 -36M47 -11L45 -35"
            fill="none"
            stroke={STROKE}
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="7" fill="#69bdb2" />
          <circle cx="20" cy="-15" r="5" fill="#dfece6" />
          <circle cx="46" cy="-9" r="8.5" fill="#f0b38b" />
          <circle cx="68" cy="5" r="6" fill="#69bdb2" />
          <circle cx="44" cy="-35" r="6" fill="#f0b38b" />
        </g>
      </g>

      <g fill="#f0b38b">
        <circle cx="104" cy="252" r="3" className="pv-bubble" style={{ animationDelay: '0.3s' }} />
        <circle cx="300" cy="244" r="4" className="pv-bubble" style={{ animationDelay: '1.4s' }} />
        <circle cx="322" cy="210" r="2.6" className="pv-bubble" style={{ animationDelay: '2.5s' }} />
      </g>

      <text
        x="378"
        y="34"
        textAnchor="end"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="10"
        fontWeight="800"
        letterSpacing="1.8"
        fill="#f0b38b"
        opacity="0.72"
      >
        R–COOR′
      </text>
    </>
  );
}

function IodineScene() {
  return (
    <>
      <defs>
        <linearGradient id="pv-iodine-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8ccff" />
          <stop offset="0.5" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#5b3fd6" />
        </linearGradient>
        <radialGradient id="pv-iodine-atom" cx="0.34" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#efe9ff" />
          <stop offset="0.45" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#4c35a8" />
        </radialGradient>
        <clipPath id="pv-iodine-clip">
          <path d="M183 92H217V140A62 62 0 1 1 183 140Z" />
        </clipPath>
      </defs>

      <Twinkles tone="#c4b5fd" />

      {/* Dropping tube */}
      <g fill="none" stroke={STROKE} strokeLinecap="round">
        <rect x="62" y="26" width="18" height="66" rx="5" fill="rgba(233,247,243,0.06)" strokeOpacity="0.5" strokeWidth="1.5" />
        <rect x="65" y="44" width="12" height="44" rx="2" fill="#a78bfa" fillOpacity="0.5" stroke="none" />
        <path d="M67 92H75L73 102H69Z" fill="rgba(233,247,243,0.14)" strokeOpacity="0.5" strokeWidth="1.4" />
      </g>
      <circle cx="71" cy="106" r="3.6" fill="#d8ccff" className="pv-drip" />
      <circle cx="71" cy="106" r="2.8" fill="#a78bfa" className="pv-drip" style={{ animationDelay: '1.3s' }} />

      {/* Iodine flask */}
      <path
        d="M183 92H217V140A62 62 0 1 1 183 140Z"
        fill="rgba(233,247,243,0.05)"
        stroke={STROKE}
        strokeOpacity="0.62"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <g clipPath="url(#pv-iodine-clip)">
        <rect x="130" y="178" width="150" height="90" fill="url(#pv-iodine-liquid)" fillOpacity="0.72" className="pv-level" />
        <ellipse cx="200" cy="178" rx="54" ry="7" fill="#e4dcff" fillOpacity="0.3" />
        <g className="pv-orbit">
          <ellipse cx="200" cy="214" rx="30" ry="9" fill="none" stroke="#f1ecff" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="6 8" />
        </g>
        <circle cx="182" cy="234" r="4" className="pv-bubble" style={{ animationDelay: '0.4s' }} fill="#e4dcff" />
        <circle cx="204" cy="240" r="3" className="pv-bubble" style={{ animationDelay: '1.6s' }} fill="#e4dcff" />
        <circle cx="222" cy="230" r="3.6" className="pv-bubble" style={{ animationDelay: '2.8s' }} fill="#e4dcff" />
        <circle cx="194" cy="246" r="2.4" className="pv-bubble" style={{ animationDelay: '3.4s' }} fill="#e4dcff" />
      </g>
      <path d="M184 96H216" stroke={STROKE} strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />

      {/* I2 molecule */}
      <g transform="translate(292 66)">
        <g className="pv-sway">
          <circle cx="14" cy="14" r="14" fill="#a78bfa" fillOpacity="0.18" />
          <path d="M10 12L30 16M10 17L30 21" stroke="#e4dcff" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          <circle cx="2" cy="8" r="14" fill="url(#pv-iodine-atom)" />
          <circle cx="38" cy="20" r="13" fill="url(#pv-iodine-atom)" />
          <circle cx="-2" cy="3" r="3.6" fill="#ffffff" fillOpacity="0.55" />
          <circle cx="34" cy="16" r="3.2" fill="#ffffff" fillOpacity="0.55" />
        </g>
      </g>
      <text
        x="356"
        y="46"
        textAnchor="end"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="12"
        fontWeight="800"
        letterSpacing="1.6"
        fill="#c4b5fd"
        opacity="0.75"
      >
        I₂
      </text>
    </>
  );
}

function FingerprintScene() {
  const ridges = [20, 32, 44, 56, 68, 80];

  return (
    <>
      <defs>
        <radialGradient id="pv-finger-glow" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#9be3da" stopOpacity="0.22" />
          <stop offset="1" stopColor="#9be3da" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="90" y="36" width="220" height="216" rx="24" fill="url(#pv-finger-glow)" />

      {/* Fingerprint ridges */}
      <g transform="translate(200 150)" fill="none" stroke="#9be3da" strokeLinecap="round">
        {ridges.map((rx, index) => {
          const ry = rx * 1.26;
          return (
            <path
              key={rx}
              d={`M ${-rx} 16 A ${rx} ${ry} 0 1 1 ${rx} 16`}
              strokeWidth={2.4 - index * 0.12}
              strokeOpacity={0.85 - index * 0.09}
              strokeDasharray="118 16"
              className="pv-dash"
              style={{ animationDuration: `${7.5 - index * 0.5}s`, animationDelay: `${index * 0.35}s` }}
            />
          );
        })}
        <path d="M-8 22A8 10 0 1 1 8 22" strokeWidth="2.2" strokeOpacity="0.85" />
        <path d="M-92 38A92 116 0 0 0 -52 96" strokeWidth="2" strokeOpacity="0.3" strokeDasharray="36 10" className="pv-dash" style={{ animationDuration: '9s' }} />
        <path d="M92 38A92 116 0 0 1 52 96" strokeWidth="2" strokeOpacity="0.3" strokeDasharray="36 10" className="pv-dash" style={{ animationDuration: '9s', animationDelay: '0.6s' }} />
      </g>

      {/* Scanning line */}
      <rect x="104" y="52" width="192" height="2.5" rx="1.2" fill="#e9f7f3" className="pv-scan" />
      <rect x="110" y="55" width="180" height="12" fill="#9be3da" opacity="0.08" className="pv-scan" />

      {/* Developing dish */}
      <g fill="none" stroke={STROKE} strokeLinecap="round">
        <path d="M146 262H254L240 280H160Z" fill="rgba(233,247,243,0.08)" strokeOpacity="0.5" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M170 262H230" strokeOpacity="0.35" strokeWidth="1.2" />
      </g>
      <g fill="#9be3da">
        <circle cx="168" cy="256" r="3" className="pv-vapor" style={{ animationDelay: '0s' }} />
        <circle cx="190" cy="252" r="4" className="pv-vapor" style={{ animationDelay: '1.1s' }} />
        <circle cx="212" cy="256" r="3.2" className="pv-vapor" style={{ animationDelay: '2.2s' }} />
        <circle cx="232" cy="258" r="2.6" className="pv-vapor" style={{ animationDelay: '3.1s' }} />
      </g>
      <g fill="#f0b38b">
        <circle cx="98" cy="206" r="2.8" className="pv-vapor" style={{ animationDelay: '0.6s' }} />
        <circle cx="308" cy="212" r="3.2" className="pv-vapor" style={{ animationDelay: '1.8s' }} />
      </g>

      <Twinkles tone="#9be3da" />

      <text
        x="34"
        y="36"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1.6"
        fill="#9be3da"
        opacity="0.72"
      >
        AgNO₃
      </text>
      <text
        x="366"
        y="36"
        textAnchor="end"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1.6"
        fill="#f0b38b"
        opacity="0.72"
      >
        I₂ VAPOR
      </text>
    </>
  );
}

function SoxhletScene() {
  return (
    <>
      <defs>
        <linearGradient id="pv-soxhlet-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7dd9e" />
          <stop offset="0.55" stopColor="#e2b25f" />
          <stop offset="1" stopColor="#9a6a2b" />
        </linearGradient>
        <clipPath id="pv-soxhlet-clip">
          <circle cx="200" cy="250" r="32" />
        </clipPath>
      </defs>

      <Twinkles tone="#f2c879" />

      {/* Condenser */}
      <g fill="none" stroke={STROKE} strokeLinecap="round" strokeLinejoin="round">
        <rect x="180" y="16" width="40" height="88" rx="14" fill="rgba(233,247,243,0.06)" strokeOpacity="0.6" strokeWidth="1.8" />
        <path
          d="M190 28H210L190 40H210L190 52H210L190 64H210L190 76H210L190 88H210"
          stroke="#9be3da"
          strokeOpacity="0.75"
          strokeWidth="1.6"
          strokeDasharray="7 5"
          className="pv-dash"
        />
        <path d="M192 104H208V126" strokeOpacity="0.55" strokeWidth="1.6" />

        {/* Extractor chamber + siphon arm */}
        <path d="M188 124H212L232 140V214H168V140Z" fill="rgba(233,247,243,0.05)" strokeOpacity="0.6" strokeWidth="1.8" />
        <path d="M232 152H252V204H232" strokeOpacity="0.5" strokeWidth="1.7" />
        <path d="M176 148H224V198Q200 210 176 198Z" fill="rgba(242,200,121,0.12)" stroke="#f2c879" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M190 210H210V228" strokeOpacity="0.55" strokeWidth="1.6" />

        {/* Receiving flask */}
        <circle cx="200" cy="250" r="32" fill="rgba(233,247,243,0.05)" strokeOpacity="0.62" strokeWidth="1.8" />
      </g>

      {/* Seeds in thimble */}
      <g fill="#f2c879" fillOpacity="0.82">
        <ellipse cx="190" cy="170" rx="7" ry="4" transform="rotate(-24 190 170)" />
        <ellipse cx="209" cy="168" rx="7" ry="4" transform="rotate(18 209 168)" />
        <ellipse cx="198" cy="184" rx="7" ry="4" transform="rotate(-8 198 184)" />
        <ellipse cx="213" cy="186" rx="6" ry="3.6" transform="rotate(28 213 186)" />
      </g>

      {/* Solvent falling inside extractor */}
      <circle cx="200" cy="100" r="3.4" fill="#9be3da" className="pv-drip" />
      <circle cx="200" cy="100" r="2.8" fill="#9be3da" className="pv-drip" style={{ animationDelay: '1.3s' }} />
      <circle cx="200" cy="208" r="3.4" fill="#f2c879" className="pv-drip" style={{ animationDelay: '0.7s' }} />

      {/* Extract in flask */}
      <g clipPath="url(#pv-soxhlet-clip)">
        <rect x="164" y="246" width="72" height="46" fill="url(#pv-soxhlet-liquid)" fillOpacity="0.85" className="pv-level" />
        <ellipse cx="200" cy="246" rx="30" ry="4" fill="#fbe6b8" fillOpacity="0.4" />
        <circle cx="188" cy="264" r="3" fill="#fbe6b8" className="pv-bubble" style={{ animationDelay: '0.2s' }} />
        <circle cx="206" cy="266" r="2.4" fill="#fbe6b8" className="pv-bubble" style={{ animationDelay: '1.5s' }} />
        <circle cx="216" cy="260" r="2.8" fill="#fbe6b8" className="pv-bubble" style={{ animationDelay: '2.7s' }} />
      </g>

      {/* Heating glow */}
      <ellipse cx="200" cy="288" rx="42" ry="5" fill="#f0b38b" fillOpacity="0.5" className="pv-pulse" />
      <path d="M148 294H252" stroke={STROKE} strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />

      {/* Floating oil droplets */}
      <g fill="#f2c879">
        <circle cx="92" cy="214" r="4" className="pv-bubble" style={{ animationDelay: '0.5s' }} />
        <circle cx="116" cy="176" r="2.8" className="pv-bubble" style={{ animationDelay: '2s' }} />
        <circle cx="308" cy="220" r="3.6" className="pv-bubble" style={{ animationDelay: '1.2s' }} />
        <circle cx="326" cy="182" r="2.6" className="pv-bubble" style={{ animationDelay: '3s' }} />
      </g>
    </>
  );
}

function ConductometryScene() {
  const curve = 'M244 104C268 150 290 196 312 206C328 200 344 140 360 96';

  return (
    <>
      <defs>
        <linearGradient id="pv-cond-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9be3da" />
          <stop offset="1" stopColor="#1c6b6c" />
        </linearGradient>
      </defs>

      <Twinkles tone="#9be3da" />

      {/* Beaker */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M62 148H150V236Q150 250 136 250H76Q62 250 62 236Z"
          fill="rgba(233,247,243,0.05)"
          stroke={STROKE}
          strokeOpacity="0.62"
          strokeWidth="1.8"
        />
        <path d="M56 148H156" stroke={STROKE} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M66 190H146V236Q146 246 136 246H76Q66 246 66 236Z" fill="url(#pv-cond-liquid)" fillOpacity="0.72" className="pv-level" stroke="none" />
        <ellipse cx="106" cy="190" rx="40" ry="5" fill="#bff0ea" fillOpacity="0.3" />

        {/* Electrodes */}
        <path d="M88 118V216M124 118V216" stroke={STROKE} strokeOpacity="0.7" strokeWidth="3.2" />
        <path d="M88 118H124" stroke={STROKE} strokeOpacity="0.35" strokeWidth="1.6" />
        <path d="M88 118Q88 100 118 100H238" stroke="#9be3da" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="4 6" className="pv-dash" />
      </g>
      <circle cx="88" cy="118" r="4.5" fill="#f0b38b" />
      <circle cx="124" cy="118" r="4.5" fill="#69bdb2" />

      {/* Ions in solution */}
      <g>
        <circle cx="96" cy="210" r="4" fill="#f0b38b" className="pv-float" />
        <circle cx="118" cy="224" r="3.4" fill="#9be3da" className="pv-float" style={{ animationDelay: '1.2s' }} />
        <circle cx="102" cy="236" r="3" fill="#f0b38b" className="pv-float" style={{ animationDelay: '2.1s' }} />
        <circle cx="132" cy="206" r="2.8" fill="#9be3da" className="pv-float" style={{ animationDelay: '0.6s' }} />
      </g>

      {/* Signal plot */}
      <g fill="none" strokeLinecap="round">
        <path d="M230 88V228H366" stroke={STROKE} strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M234 100H360M234 136H360M234 172H360M234 208H360" stroke={STROKE} strokeOpacity="0.07" strokeWidth="1" />
        <path d={curve} stroke="#69bdb2" strokeOpacity="0.22" strokeWidth="8" />
        <path
          d={curve}
          stroke="#9be3da"
          strokeWidth="2.6"
          strokeDasharray="310"
          className="pv-draw"
          style={{ '--pv-len': 310 }}
        />
      </g>
      <circle cx="312" cy="206" r="5" fill="#f0b38b" className="pv-pulse" />
      <circle cx="312" cy="206" r="11" fill="none" stroke="#f0b38b" strokeOpacity="0.4" strokeWidth="1.2" className="pv-pulse" />

      <text
        x="222"
        y="82"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="12"
        fontWeight="800"
        fill="#9be3da"
        opacity="0.72"
      >
        κ
      </text>
      <text
        x="366"
        y="246"
        textAnchor="end"
        fontFamily="'Manrope Variable', sans-serif"
        fontSize="10"
        fontWeight="800"
        letterSpacing="1.6"
        fill="#9be3da"
        opacity="0.62"
      >
        V
      </text>
    </>
  );
}

const SCENES = {
  ester: EsterScene,
  iodine: IodineScene,
  fingerprint: FingerprintScene,
  soxhlet: SoxhletScene,
  conductometry: ConductometryScene,
};

export default function ProjectVisual({ variant }) {
  const theme = THEMES[variant] ?? THEMES.ester;
  const Scene = SCENES[variant] ?? EsterScene;

  return (
    <div
      className="proj-stage relative overflow-hidden rounded-[1.5rem] border border-cream/10 shadow-[0_30px_60px_-36px_rgba(7,22,28,0.95)] sm:rounded-[1.75rem]"
      style={{ background: theme.stage }}
      aria-hidden="true"
    >
      <div
        className="proj-glow pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full blur-3xl"
        style={{ background: theme.glow }}
      />
      <svg viewBox="0 0 400 300" className="relative block h-auto w-full" aria-hidden="true" focusable="false">
        <Scene />
      </svg>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{ background: 'linear-gradient(to top, rgba(7,22,28,0.55), transparent)' }}
      />
    </div>
  );
}
