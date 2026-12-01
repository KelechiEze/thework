/** Small 3D-style objects used on cards, stats tiles and inline in text. */

export function Envelope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="env-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b45ff" />
          <stop offset="1" stopColor="#3d10b8" />
        </linearGradient>
      </defs>
      <path d="M8 30 L92 8 L114 62 L30 90 Z" fill="#2a0a8a" transform="translate(3 5)" />
      <path d="M8 30 L92 8 L114 62 L30 90 Z" fill="url(#env-body)" />
      <path d="M8 30 L60 58 L92 8" fill="none" stroke="#9f7bff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 90 L52 52 M114 62 L70 48" stroke="#2a0a8a" strokeWidth="2.5" opacity="0.6" />
      <circle cx="62" cy="55" r="11" fill="#ffd21f" />
      <circle cx="62" cy="55" r="6" fill="none" stroke="#e0a800" strokeWidth="2" />
    </svg>
  );
}

export function Megaphone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mega" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a4a" />
          <stop offset="1" stopColor="#d42d12" />
        </linearGradient>
      </defs>
      <path d="M30 44 L84 14 L96 86 L38 70 Z" fill="url(#mega)" />
      <ellipse cx="90" cy="50" rx="12" ry="37" fill="#a8200c" transform="rotate(-10 90 50)" />
      <ellipse cx="90" cy="50" rx="7" ry="28" fill="#ffb27a" transform="rotate(-10 90 50)" />
      <rect x="16" y="44" width="22" height="28" rx="6" fill="#ffd21f" transform="rotate(-12 27 58)" />
      <path d="M40 70 L48 100 L60 98 L54 72" fill="#c22a10" />
    </svg>
  );
}

export function Heart3D({ className }: { className?: string }) {
  const heart =
    "M100 180 C40 130 0 95 0 55 C0 20 28 0 58 0 C78 0 92 12 100 28 C108 12 122 0 142 0 C172 0 200 20 200 55 C200 95 160 130 100 180 Z";
  return (
    <svg viewBox="-20 -20 250 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="h3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd1ef" />
          <stop offset="1" stopColor="#ff5cc0" />
        </linearGradient>
        <linearGradient id="h3d-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#ff3d1c" />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 100 90)">
        <path d={heart} fill="url(#h3d-side)" transform="translate(14 18)" />
        <path d={heart} fill="url(#h3d)" />
        <path d={heart} fill="#4a14b8" transform="translate(54 52) scale(0.46)" />
      </g>
    </svg>
  );
}

export function Orb({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="orb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7ac8" />
          <stop offset="0.45" stopColor="#ffb1d9" />
          <stop offset="0.55" stopColor="#9b6bff" />
          <stop offset="1" stopColor="#4a1cc0" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#orb)" />
      <path d="M8 46 C30 40 70 56 92 48" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" />
      <ellipse cx="36" cy="26" rx="14" ry="7" fill="#fff" opacity="0.45" />
    </svg>
  );
}

/** Stats tiles (square illustrations). */
export function TileReach() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <rect width="120" height="110" fill="#4719b9" />
      <path d="M-10 70 C30 40 60 90 130 50 L130 110 L-10 110 Z" fill="#5b2be0" />
      <path d="M10 30 C40 20 70 40 110 15" stroke="#9f7bff" strokeWidth="1.5" fill="none" />
      <circle cx="88" cy="26" r="8" fill="#a9b2ee" />
      <g transform="translate(48 50) rotate(-10)">
        <rect x="0" y="10" width="34" height="32" rx="3" fill="#ff7a2c" />
        <path d="M0 10 L10 0 H44 L34 10 Z" fill="#ffb06a" />
        <path d="M34 10 L44 0 V32 L34 42 Z" fill="#c9420f" />
        <path d="M17 33 C10 28 8 24 11 21 C13 19 16 20 17 22 C18 20 21 19 23 21 C26 24 24 28 17 33 Z" fill="#ffd21f" />
      </g>
      <path d="M30 40 L40 36 L36 46 Z" fill="#ffd21f" />
    </svg>
  );
}

export function TileRecall() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <rect width="120" height="110" fill="#6f88ed" />
      <rect x="40" y="18" width="46" height="70" rx="10" fill="#4965c9" />
      <path d="M44 30 L80 24 L84 66 L48 72 Z" fill="#9db0ff" />
      <path d="M58 40 L70 46 L58 54 Z" fill="#ff5a3c" />
      <path d="M52 60 h8 v6 h-8z" fill="#ffd21f" />
      <g fill="none" strokeLinecap="round">
        <path d="M14 70 C14 30 104 30 104 60 C104 90 30 92 30 64" stroke="#3d10b8" strokeWidth="11" />
        <path d="M14 70 C14 30 104 30 104 60" stroke="#ff7ac8" strokeWidth="4" opacity="0.8" />
        <path d="M30 100 C20 80 60 70 96 90" stroke="#4a1cc0" strokeWidth="10" />
      </g>
    </svg>
  );
}

export function TileTime() {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <rect width="120" height="110" fill="#4719b9" />
      <rect x="10" y="10" width="44" height="44" rx="8" fill="#5e1fdf" />
      <path d="M62 20 L104 30 L96 70 L54 60 Z" fill="#f2e0c8" />
      <path d="M62 20 L104 30 L80 42 Z" fill="#ff7a2c" />
      <rect x="22" y="50" width="34" height="28" rx="8" fill="#ff7ac8" />
      <circle cx="33" cy="64" r="3" fill="#3d10b8" />
      <circle cx="45" cy="64" r="3" fill="#3d10b8" />
      <circle cx="84" cy="82" r="16" fill="#3d10b8" />
      <circle cx="84" cy="82" r="8" fill="none" stroke="#9f7bff" strokeWidth="3" />
      <g fill="#fff" opacity="0.8">
        <circle cx="36" cy="96" r="1.6" />
        <circle cx="42" cy="96" r="1.6" />
        <circle cx="48" cy="96" r="1.6" />
        <circle cx="54" cy="96" r="1.6" />
      </g>
    </svg>
  );
}

/** CTA illustration: ribbon looping around a tilted cylinder, with a pen. */
export function RibbonSculpture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 360" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rs-cyl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c8d3ff" />
          <stop offset="0.6" stopColor="#7d90f2" />
          <stop offset="1" stopColor="#3d4fc4" />
        </linearGradient>
        <linearGradient id="rs-rib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b2ff0" />
          <stop offset="0.5" stopColor="#ff7ac8" />
          <stop offset="1" stopColor="#3d10b8" />
        </linearGradient>
      </defs>
      <circle cx="170" cy="70" r="46" fill="#4a1cc0" />
      <g transform="rotate(-18 170 170)">
        <rect x="110" y="70" width="120" height="190" rx="18" fill="url(#rs-cyl)" />
        <path d="M150 120 L182 136 L150 152 Z" fill="none" stroke="#ff3d1c" strokeWidth="6" strokeLinejoin="round" />
        <rect x="140" y="180" width="18" height="12" fill="#ffd21f" />
        <circle cx="152" cy="212" r="10" fill="#ff7a2c" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M60 300 C20 230 60 150 140 140 C230 130 290 190 250 250 C210 310 110 290 90 230" stroke="#3d10b8" strokeWidth="26" />
        <path d="M60 300 C20 230 60 150 140 140 C230 130 290 190 250 250" stroke="url(#rs-rib)" strokeWidth="10" opacity="0.9" />
        <path d="M120 350 C110 300 160 290 200 330" stroke="#3d10b8" strokeWidth="24" />
      </g>
      <g transform="translate(232 40) rotate(28)">
        <rect x="-8" y="0" width="16" height="120" rx="6" fill="#3d10b8" />
        <path d="M-8 0 L0 -26 L8 0 Z" fill="#c8d3ff" />
        <rect x="-8" y="30" width="16" height="10" fill="#6b2ff0" />
      </g>
      <circle cx="78" cy="40" r="9" fill="#ffd21f" />
    </svg>
  );
}
