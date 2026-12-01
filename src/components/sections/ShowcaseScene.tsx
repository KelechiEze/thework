/**
 * Tall isometric "brand studio" illustration (1440 × 2700) split into three
 * depth layers so the camera pan can parallax them independently.
 * Shared <defs> live in the back layer (ids resolve document-wide).
 */

export const SCENE_W = 1440;
export const SCENE_H = 2700;

const INK = "#1c0b5c";

function Defs() {
  return (
    <defs>
      <pattern id="sc-dots" width="9" height="9" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.6" fill="#ffffff" opacity="0.55" />
      </pattern>
      <pattern id="sc-dots-dark" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#2a0d86" opacity="0.65" />
      </pattern>
      <radialGradient id="sc-planet" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#eef0ff" />
        <stop offset="0.55" stopColor="#a9b2ee" />
        <stop offset="1" stopColor="#5a5fcf" />
      </radialGradient>
      <radialGradient id="sc-smiley" cx="0.3" cy="0.25" r="0.85">
        <stop offset="0" stopColor="#d7e6c9" />
        <stop offset="0.35" stopColor="#9fb0e8" />
        <stop offset="1" stopColor="#5458d2" />
      </radialGradient>
      <linearGradient id="sc-heart" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffd1ef" />
        <stop offset="0.5" stopColor="#ff8fd6" />
        <stop offset="1" stopColor="#f25bc0" />
      </linearGradient>
      <linearGradient id="sc-heart-side" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff9a3c" />
        <stop offset="1" stopColor="#ff4a1c" />
      </linearGradient>
      <linearGradient id="sc-pencil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff4b8" />
        <stop offset="0.45" stopColor="#ffd84a" />
        <stop offset="1" stopColor="#f29a00" />
      </linearGradient>
      <linearGradient id="sc-cone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff8fd0" />
        <stop offset="0.6" stopColor="#ff5a7a" />
        <stop offset="1" stopColor="#ff4a14" />
      </linearGradient>
      <linearGradient id="sc-ring" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8fa2ff" />
        <stop offset="1" stopColor="#ffd21f" />
      </linearGradient>
      <clipPath id="sc-planet-clip">
        <circle cx="380" cy="380" r="120" />
      </clipPath>
      <clipPath id="sc-smiley-clip">
        <circle cx="330" cy="2130" r="360" />
      </clipPath>
    </defs>
  );
}

/** Isometric cube centred at (x, y). */
function Cube({ x, y, s, top, left, right }: { x: number; y: number; s: number; top: string; left: string; right: string }) {
  const h = s * 0.58;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-h} L${s} ${-h * 2} L${s * 2} ${-h} L${s} 0 Z`} fill={top} />
      <path d={`M0 ${-h} L${s} 0 L${s} ${s * 1.1} L0 ${s * 1.1 - h} Z`} fill={left} />
      <path d={`M${s} 0 L${s * 2} ${-h} L${s * 2} ${s * 1.1 - h} L${s} ${s * 1.1} Z`} fill={right} />
    </g>
  );
}

function Glove({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M10 60 C0 45 0 30 6 18 C9 12 15 14 15 20 L16 30 L18 6 C19 0 27 0 27 6 L27 26 L30 2 C31 -4 39 -3 39 3 L38 27 L42 8 C43 2 51 3 50 9 L47 34 L54 26 C58 22 64 27 60 33 L48 54 C42 64 22 68 10 60 Z"
      fill={fill}
    />
  );
}

export function SceneBack() {
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <Defs />
      {/* orbit lines around the planet */}
      <g fill="none" stroke="#fff" strokeWidth="2.2" opacity="0.6">
        <circle cx="380" cy="380" r="185" />
        <circle cx="380" cy="380" r="245" opacity="0.6" />
        <path d="M40 660 C320 560 640 720 820 540 C960 400 1180 420 1440 300" />
        <path d="M-20 1180 C200 1080 260 1300 480 1240" />
        <path d="M1100 820 C1180 900 1300 860 1440 980" />
        <path d="M60 1600 C220 1660 260 1760 120 1840" />
      </g>
      <circle cx="230" cy="560" r="14" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <circle cx="1210" cy="250" r="9" fill="none" stroke="#fff" strokeWidth="2" opacity="0.5" />

      {/* dark machinery panels */}
      <g>
        <rect x="960" y="720" width="440" height="560" rx="40" fill="#3d14ad" />
        <rect x="995" y="760" width="370" height="200" rx="22" fill="#4a1fc4" />
        <rect x="995" y="760" width="370" height="200" rx="22" fill="url(#sc-dots-dark)" />
        <rect x="1060" y="1640" width="380" height="520" rx="46" fill="#3a12a6" />
        <rect x="1100" y="1690" width="300" height="190" rx="24" fill="#5428d8" />
        <rect x="-40" y="1500" width="620" height="140" rx="70" fill="#3b12a6" />
        <rect x="-40" y="1500" width="620" height="44" rx="22" fill="#5a2fdc" opacity="0.6" />
        <rect x="560" y="1880" width="900" height="120" rx="60" fill="#3a10a2" />
        <rect x="560" y="1880" width="900" height="40" rx="20" fill="#5b2fe0" opacity="0.5" />
        <rect x="380" y="2480" width="1100" height="120" rx="60" fill="#2f0b8e" />
        <path d="M600 2420 C800 2390 1100 2400 1440 2440 L1440 2700 L560 2700 Z" fill="#3a10a8" />
      </g>
    </svg>
  );
}

export function SceneMid() {
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {/* planet */}
      <circle cx="380" cy="380" r="120" fill="url(#sc-planet)" />
      <g clipPath="url(#sc-planet-clip)">
        <circle cx="440" cy="440" r="120" fill="url(#sc-dots-dark)" />
        <path d="M280 330 C340 300 420 320 480 300" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" />
      </g>

      {/* chat bubble with three dots */}
      <g transform="translate(170 960) skewY(-12)">
        <rect x="14" y="20" width="340" height="190" rx="34" fill="#22097a" />
        <rect x="0" y="0" width="340" height="190" rx="34" fill="#2d1188" />
        <rect x="0" y="0" width="340" height="190" rx="34" fill="url(#sc-dots)" opacity="0.35" />
        <path d="M230 186 L270 250 L272 186 Z" fill="#2d1188" />
        <g fill="none" stroke="#b9a8ff" strokeWidth="4">
          <circle cx="110" cy="95" r="17" />
          <circle cx="170" cy="95" r="17" />
          <circle cx="230" cy="95" r="17" />
        </g>
      </g>

      {/* waving hands + outline speech box */}
      <g>
        <rect x="1190" y="980" width="150" height="120" rx="12" fill="none" stroke="#e9e2ff" strokeWidth="4" />
        <path d="M1240 1100 L1222 1140 L1270 1100" fill="none" stroke="#e9e2ff" strokeWidth="4" strokeLinejoin="round" />
        <Glove x={1060} y={1030} fill="#fff6e8" />
        <Glove x={1130} y={1030} fill="#ff6a2c" />
        <Glove x={1205} y={1030} fill="#8a3a10" />
      </g>

      {/* tablet device */}
      <g>
        <rect x="960" y="1250" width="270" height="400" rx="28" fill="#3a14b2" stroke="#8a6cff" strokeWidth="5" />
        <rect x="995" y="1300" width="200" height="150" rx="10" fill="none" stroke="#b6a2ff" strokeWidth="4" />
        <path d="M1020 1340 H1160 M1020 1370 H1130 M1020 1400 H1150" stroke="#b6a2ff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="1065" cy="1430" r="7" fill="#ff5a3c" />
        <rect x="975" y="1490" width="22" height="60" rx="10" fill="#8a6cff" />
        <rect x="975" y="1565" width="22" height="40" rx="10" fill="#8a6cff" />
        <path d="M1020 1610 h20 v-14 h20 v14 h20 v-14 h20" stroke="#8a6cff" strokeWidth="6" fill="none" />
      </g>

      {/* cubes */}
      <Cube x={1120} y={1500} s={70} top="#fff3c4" left="#e9da9e" right="#5a68d6" />
      <Cube x={1270} y={1440} s={95} top="#fff3c4" left="#4e5bcc" right="#3f4ab8" />

      {/* yellow + cream dots */}
      <circle cx="1150" cy="1900" r="15" fill="#ffd21f" />
      <circle cx="1275" cy="1880" r="40" fill="#fff6d6" />
      <path d="M1258 1858 C1290 1866 1296 1900 1272 1912" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />

      {/* traffic-cone spotlight */}
      <g>
        <path d="M915 1820 L1040 2220 L800 2220 Z" fill="url(#sc-cone)" />
        <path d="M915 1820 L1040 2220 L960 2220 Z" fill="#ff3a10" opacity="0.55" />
        <g fill="none" stroke="#ffd21f" strokeWidth="5">
          <circle cx="880" cy="2090" r="44" />
          <circle cx="880" cy="2090" r="66" opacity="0.75" />
        </g>
        <rect x="810" y="2210" width="240" height="130" rx="10" fill="#26096f" />
        <rect x="810" y="2210" width="240" height="26" fill="#3c14a6" />
        <circle cx="930" cy="2285" r="38" fill="none" stroke="url(#sc-ring)" strokeWidth="12" />
        <circle cx="930" cy="2285" r="18" fill="url(#sc-dots)" />
      </g>
    </svg>
  );
}

export function SceneFront() {
  const heart =
    "M100 180 C40 130 0 95 0 55 C0 20 28 0 58 0 C78 0 92 12 100 28 C108 12 122 0 142 0 C172 0 200 20 200 55 C200 95 160 130 100 180 Z";
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {/* 3D heart */}
      <g transform="translate(800 230) rotate(-14 130 120) scale(1.3)">
        <path d={heart} fill="url(#sc-heart-side)" transform="translate(16 22)" />
        <path d={heart} fill="url(#sc-heart)" />
        <path d={heart} fill="#3c0fa6" transform="translate(52 50) scale(0.48)" />
      </g>

      {/* giant pencil */}
      <g transform="translate(760 1260) rotate(-52)">
        <rect x="-480" y="-62" width="760" height="124" fill="url(#sc-pencil)" />
        <path d="M-480 -20 H280 M-480 22 H280" stroke="#f2a400" strokeWidth="4" opacity="0.6" />
        <path d="M280 -62 L430 0 L280 62 Z" fill="#ff7a2f" />
        <path d="M390 -17 L430 0 L390 17 Z" fill="#2a0d6e" />
        <rect x="-520" y="-62" width="44" height="124" fill="#ffd9a0" />
        {/* translucent eraser "block" */}
        <rect x="-830" y="-150" width="330" height="300" rx="70" fill="#8d7cf3" opacity="0.82" />
        <rect x="-830" y="-150" width="330" height="300" rx="70" fill="none" stroke="#b7a9ff" strokeWidth="4" opacity="0.6" />
      </g>

      {/* pink spikes */}
      <path d="M520 1780 L585 1925 L500 1910 Z" fill="#ff73c8" />
      <path d="M660 1840 L690 1960 L630 1950 Z" fill="#ff73c8" />

      {/* smiley sphere */}
      <circle cx="330" cy="2130" r="360" fill="url(#sc-smiley)" />
      <g clipPath="url(#sc-smiley-clip)">
        <circle cx="430" cy="2250" r="340" fill="url(#sc-dots)" opacity="0.5" />
      </g>
      <path d="M250 1990 V2050 M360 1980 V2040" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M170 2120 C220 2260 400 2260 470 2110" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M40 1900 C300 1960 520 1840 700 1700" fill="none" stroke="#fff" strokeWidth="3" opacity="0.7" />
    </svg>
  );
}
