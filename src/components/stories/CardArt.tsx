/**
 * Illustrated card faces (300×400). Pure SVG so they stay crisp at any size;
 * swap any of them for a real <Image> later by passing `src` to the card.
 */

/** Tiny deterministic PRNG so server & client render identical art. */
function rng(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function Stars({ seed, count, color = "#fff" }: { seed: number; count: number; color?: string }) {
  const rand = rng(seed);
  return (
    <g fill={color}>
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={r2(rand() * 300)}
          cy={r2(rand() * 400)}
          r={r2(0.5 + rand() * 1.4)}
          opacity={r2(0.4 + rand() * 0.6)}
        />
      ))}
    </g>
  );
}

/** Black night sky, white staircase climbing to a bright doorway. */
function NightStairs() {
  const steps = Array.from({ length: 12 }, (_, i) => {
    const t0 = i / 12;
    const t1 = (i + 1) / 12;
    const y0 = 400 - t0 * 250;
    const y1 = 400 - t1 * 250;
    const w0 = 150 - t0 * 128;
    const w1 = 150 - t1 * 128;
    return { y0, y1, w0, w1, i };
  });
  return (
    <>
      <rect width="300" height="400" fill="#0c0c10" />
      <Stars seed={7} count={90} />
      <defs>
        <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d5fe0" />
          <stop offset="1" stopColor="#8cc4ff" />
        </linearGradient>
      </defs>
      <rect x="128" y="96" width="44" height="58" fill="url(#ns-sky)" />
      <ellipse cx="150" cy="146" rx="26" ry="8" fill="#fff" />
      <ellipse cx="138" cy="141" rx="10" ry="6" fill="#fff" />
      <path d="M128 96 L110 90 L110 162 L128 154 Z" fill="#e9e9e9" />
      <path d="M172 96 L190 90 L190 162 L172 154 Z" fill="#cfcfcf" />
      {steps.map(({ y0, y1, w0, w1, i }) => (
        <g key={i}>
          <path
            d={`M${150 - w0} ${y0} L${150 + w0} ${y0} L${150 + w1} ${y1 + 6} L${150 - w1} ${y1 + 6} Z`}
            fill={i % 2 ? "#f4f4f4" : "#dcdcdc"}
          />
        </g>
      ))}
    </>
  );
}

/** Saturated yellow painting with a twisted tree and two tiny walkers. */
function GoldenTree() {
  const rand = rng(21);
  return (
    <>
      <defs>
        <radialGradient id="gt-bg" cx="0.55" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#ffd84a" />
          <stop offset="0.6" stopColor="#f6b417" />
          <stop offset="1" stopColor="#d98100" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#gt-bg)" />
      <g stroke="#fff3b0" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
        {Array.from({ length: 160 }, (_, i) => {
          const x = rand() * 300;
          const y = rand() * 400;
          const a = rand() * Math.PI;
          return (
            <line
              key={i}
              x1={r2(x)}
              y1={r2(y)}
              x2={r2(x + Math.cos(a) * 9)}
              y2={r2(y + Math.sin(a) * 9)}
            />
          );
        })}
      </g>
      <g fill="none" stroke="#6b3d12" strokeLinecap="round">
        <path d="M205 330 C200 280 215 250 190 210 C170 180 150 170 120 150" strokeWidth="14" />
        <path d="M192 215 C215 190 240 170 270 160" strokeWidth="8" />
        <path d="M160 175 C150 140 160 110 150 80" strokeWidth="6" />
        <path d="M130 156 C100 150 80 130 60 110" strokeWidth="5" />
        <path d="M228 182 C240 150 238 120 250 95" strokeWidth="4" />
      </g>
      <path d="M150 330 Q205 318 290 334 L300 400 L120 400 Z" fill="#c96f00" opacity="0.5" />
      <g fill="#1b1b1b">
        <rect x="230" y="300" width="7" height="24" rx="3" />
        <circle cx="233.5" cy="296" r="4.5" />
        <rect x="243" y="304" width="6" height="20" rx="3" fill="#f5f0e8" />
        <circle cx="246" cy="300" r="4" />
      </g>
    </>
  );
}

/** Hot-pink doorway opening onto lavender sky and soft pink clouds. */
function PinkPortal() {
  return (
    <>
      <defs>
        <linearGradient id="pp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3277d" />
          <stop offset="1" stopColor="#b80f5c" />
        </linearGradient>
        <linearGradient id="pp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7e8cff" />
          <stop offset="0.7" stopColor="#d6a6f0" />
          <stop offset="1" stopColor="#ffc1dc" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#pp-bg)" />
      <path d="M40 40 L250 70 L250 360 L40 400 Z" fill="#ff5fa6" opacity="0.35" />
      <rect x="62" y="64" width="170" height="276" fill="url(#pp-sky)" />
      <g fill="#ffd9ea">
        <circle cx="90" cy="300" r="34" />
        <circle cx="130" cy="282" r="40" />
        <circle cx="176" cy="296" r="36" />
        <circle cx="214" cy="310" r="28" />
        <rect x="62" y="300" width="170" height="40" />
      </g>
      <g fill="#ffb6d3">
        <circle cx="110" cy="318" r="22" />
        <circle cx="170" cy="322" r="24" />
      </g>
      <path d="M232 64 L262 40 L262 380 L232 340 Z" fill="#9c0a4c" />
    </>
  );
}

/** Deep-red surreal staircase spiralling across the card. */
function RedStairs() {
  const pts = Array.from({ length: 34 }, (_, i) => {
    const t = i / 33;
    const x = 150 + Math.sin(t * Math.PI * 2.2) * 95;
    const y = 30 + t * 360;
    return [x, y] as const;
  });
  return (
    <>
      <defs>
        <radialGradient id="rs-bg" cx="0.3" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#ee2b2b" />
          <stop offset="1" stopColor="#9d0b10" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#rs-bg)" />
      <path
        d={`M${pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L")}`}
        fill="none"
        stroke="#6e0508"
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(6 8)"
        opacity="0.6"
      />
      <path
        d={`M${pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L")}`}
        fill="none"
        stroke="#efe3cf"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M${pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L")}`}
        fill="none"
        stroke="#b9a68a"
        strokeWidth="26"
        strokeDasharray="2 7"
      />
    </>
  );
}

/** Silver gradient sky, black mountain range, golden glow at the foot. */
function MoonMountains() {
  return (
    <>
      <defs>
        <linearGradient id="mm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f3f3" />
          <stop offset="0.6" stopColor="#9a9a9a" />
          <stop offset="1" stopColor="#3a3a3a" />
        </linearGradient>
        <radialGradient id="mm-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe36e" />
          <stop offset="1" stopColor="#ffe36e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#mm-bg)" />
      <Stars seed={3} count={24} color="#fff" />
      <path d="M0 250 L60 170 L95 210 L150 120 L205 205 L240 165 L300 230 L300 400 L0 400 Z" fill="#2a2a2a" />
      <path d="M150 120 L170 150 L158 148 L150 165 L140 146 L132 152 Z" fill="#e8e8e8" />
      <path d="M0 300 L40 260 L80 290 L130 250 L190 300 L250 262 L300 290 L300 400 L0 400 Z" fill="#111" />
      <circle cx="150" cy="370" r="70" fill="url(#mm-glow)" />
      <path d="M135 372 Q150 352 165 372 Z" fill="#ffcf3a" />
    </>
  );
}

/** White page of tiny text with a V-shaped tear revealing grey below. */
function TornPage() {
  const rand = rng(11);
  return (
    <>
      <rect width="300" height="400" fill="#fbfbfb" />
      <g fill="#8a8a8a">
        {Array.from({ length: 46 }, (_, row) =>
          Array.from({ length: 6 }, (_, c) => {
            const w = 20 + rand() * 26;
            return (
              <rect
                key={`${row}-${c}`}
                x={r2(18 + c * 46)}
                y={40 + row * 7.2}
                width={r2(w)}
                height="2.6"
                rx="1"
                opacity={r2(0.45 + rand() * 0.4)}
              />
            );
          }),
        )}
      </g>
      <path
        d="M70 30 L95 120 L88 128 L120 230 L112 238 L150 360 L188 238 L180 230 L212 128 L205 120 L232 30 L200 60 L150 250 L100 60 Z"
        fill="#cfcfcf"
      />
      <path d="M100 60 L150 250 L200 60 L200 330 L100 330 Z" fill="#d7d7d7" />
      <path d="M100 60 L150 250 L200 60" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
    </>
  );
}

/** Lavender card with a cheerful sun and a peach cloud. */
function LavenderSun() {
  return (
    <>
      <rect width="300" height="400" fill="#9b8df4" />
      <path d="M0 260 Q150 210 300 270 L300 400 L0 400 Z" fill="#8576ea" />
      <g transform="translate(205 110)">
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="-3" y="-52" width="6" height="16" rx="3" fill="#ffc531" transform={`rotate(${i * 36})`} />
        ))}
        <circle r="28" fill="#ffc531" />
      </g>
      <g fill="#ffd3b4">
        <circle cx="80" cy="300" r="40" />
        <circle cx="130" cy="280" r="48" />
        <circle cx="180" cy="305" r="34" />
        <rect x="40" y="300" width="175" height="40" rx="20" />
      </g>
    </>
  );
}

/** Lush green gradient with soft diagonal light streaks. */
function GreenField() {
  return (
    <>
      <defs>
        <linearGradient id="gf-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f6b34" />
          <stop offset="0.55" stopColor="#3fae4e" />
          <stop offset="1" stopColor="#c8e36a" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#gf-bg)" />
      <g stroke="#e9ffb5" strokeWidth="10" opacity="0.18">
        <line x1="-40" y1="120" x2="320" y2="-60" />
        <line x1="-40" y1="220" x2="340" y2="20" />
        <line x1="-40" y1="330" x2="360" y2="110" />
      </g>
      <path d="M0 330 Q90 290 170 320 T300 300 L300 400 L0 400 Z" fill="#0b4f26" />
    </>
  );
}

export const CARD_ART = [
  { key: "night", label: "Night stairs", Art: NightStairs },
  { key: "gold", label: "Golden tree", Art: GoldenTree },
  { key: "pink", label: "Pink portal", Art: PinkPortal },
  { key: "red", label: "Red stairs", Art: RedStairs },
  { key: "moon", label: "Moon mountains", Art: MoonMountains },
  { key: "torn", label: "Torn page", Art: TornPage },
  { key: "lavender", label: "Lavender sun", Art: LavenderSun },
  { key: "green", label: "Green field", Art: GreenField },
] as const;

export function CardFace({ index }: { index: number }) {
  const { Art } = CARD_ART[index % CARD_ART.length];
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  );
}
