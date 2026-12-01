/**
 * Cartoon sticker icons (64×64) in a bold black / bright blue / white style.
 * They ride in the "icon train" before turning into letters.
 */

const K = "#111"; // ink
const B = "#2F86FF"; // blue
const W = "#fff";

const stroke = {
  stroke: K,
  strokeWidth: 3.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

export type IconName =
  | "plane"
  | "camera"
  | "bunny"
  | "phone"
  | "mailbox"
  | "computer"
  | "radio"
  | "crown"
  | "diamond"
  | "tablet"
  | "dome"
  | "eye"
  | "tv"
  | "console";

const ICONS: Record<IconName, React.ReactNode> = {
  plane: (
    <>
      <path d="M5 33 L59 11 L31 38 Z" fill={W} {...stroke} />
      <path d="M31 38 L59 11 L41 54 Z" fill={B} {...stroke} />
      <path d="M31 38 L29 51 L37 45" fill={K} {...stroke} />
    </>
  ),
  camera: (
    <>
      <rect x="15" y="12" width="14" height="9" rx="2" fill={K} {...stroke} />
      <rect x="6" y="19" width="52" height="34" rx="7" fill={W} {...stroke} />
      <circle cx="35" cy="36" r="12" fill={K} {...stroke} />
      <circle cx="35" cy="36" r="6.5" fill={B} />
      <circle cx="32" cy="33" r="2.2" fill={W} />
      <rect x="11" y="25" width="9" height="5" rx="1.5" fill={B} />
    </>
  ),
  bunny: (
    <>
      <ellipse cx="32" cy="54" rx="27" ry="7" fill={K} />
      <ellipse cx="24" cy="18" rx="5.5" ry="14" fill={W} {...stroke} />
      <ellipse cx="40" cy="18" rx="5.5" ry="14" fill={W} {...stroke} />
      <ellipse cx="24" cy="19" rx="2" ry="8" fill={B} />
      <ellipse cx="40" cy="19" rx="2" ry="8" fill={B} />
      <path d="M13 54 C13 38 21 30 32 30 C43 30 51 38 51 54 Z" fill={W} {...stroke} />
      <circle cx="26" cy="42" r="2.4" fill={K} />
      <circle cx="38" cy="42" r="2.4" fill={K} />
      <path d="M30 47 Q32 49 34 47" fill="none" {...stroke} strokeWidth={2.5} />
    </>
  ),
  phone: (
    <>
      <rect x="17" y="5" width="30" height="54" rx="7" fill={K} {...stroke} />
      <rect x="21.5" y="12" width="21" height="36" rx="3" fill={B} />
      <rect x="24" y="25" width="16" height="6" rx="3" fill={K} />
      <circle cx="28" cy="28" r="1.6" fill={W} />
      <circle cx="36" cy="28" r="1.6" fill={W} />
      <path d="M27 37 Q32 41 37 37" fill="none" stroke={W} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx="32" cy="53" r="2" fill={W} />
    </>
  ),
  mailbox: (
    <>
      <path d="M15 58 V29 A17 17 0 0 1 49 29 V58 Z" fill={K} {...stroke} />
      <rect x="21" y="34" width="22" height="7" rx="1.5" fill={B} />
      <rect x="21" y="46" width="22" height="3" rx="1.5" fill={W} />
      <path d="M53 4 L55 10 L61 12 L55 14 L53 20 L51 14 L45 12 L51 10 Z" fill={K} />
    </>
  ),
  computer: (
    <>
      <rect x="9" y="7" width="44" height="34" rx="5" fill={K} {...stroke} />
      <rect x="14" y="12" width="34" height="24" rx="2" fill={B} />
      <path d="M31 31 C24 26 22 22 25 19 C27.5 17 30 18 31 20.5 C32 18 34.5 17 37 19 C40 22 38 26 31 31 Z" fill={K} />
      <path d="M5 47 H57 L53 58 H9 Z" fill={W} {...stroke} />
      <path d="M15 52.5 H47" stroke={K} strokeWidth={2.5} strokeDasharray="3 3" />
    </>
  ),
  radio: (
    <>
      <path d="M18 19 V12 H46 V19" fill="none" {...stroke} />
      <rect x="5" y="18" width="54" height="36" rx="7" fill={W} {...stroke} />
      <circle cx="20" cy="37" r="9.5" fill={K} />
      <circle cx="44" cy="37" r="9.5" fill={K} />
      <circle cx="20" cy="37" r="4.5" fill={B} />
      <circle cx="44" cy="37" r="4.5" fill={B} />
      <rect x="27" y="23" width="10" height="4" rx="2" fill={B} />
      <path d="M61 22 l2 -3 M62 30 h2.5" stroke={B} strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
  crown: (
    <>
      <path d="M8 45 L11 17 L23 31 L32 11 L41 31 L53 17 L56 45 Z" fill={W} {...stroke} />
      <rect x="7" y="44" width="50" height="11" rx="2" fill={K} {...stroke} />
      <circle cx="11" cy="15" r="3.5" fill={K} />
      <circle cx="32" cy="9" r="3.5" fill={K} />
      <circle cx="53" cy="15" r="3.5" fill={K} />
      <path d="M32 25 L36 32 L32 39 L28 32 Z" fill={B} />
      <circle cx="19" cy="49.5" r="2.3" fill={W} />
      <circle cx="32" cy="49.5" r="2.3" fill={W} />
      <circle cx="45" cy="49.5" r="2.3" fill={W} />
    </>
  ),
  diamond: (
    <>
      <path d="M10 24 L21 11 H43 L54 24 L32 55 Z" fill={B} {...stroke} />
      <path d="M10 24 H54 M21 11 L27 24 L32 55 L37 24 L43 11 M27 24 L32 11 L37 24" fill="none" {...stroke} strokeWidth={2.5} />
      <path d="M21 14 L25 22 H15 Z" fill={W} />
    </>
  ),
  tablet: (
    <>
      <rect x="5" y="13" width="54" height="40" rx="6" fill={K} {...stroke} />
      <rect x="10.5" y="18.5" width="43" height="29" rx="2" fill={B} />
      <path d="M32 21 C37 25 38 32 36 38 H28 C26 32 27 25 32 21 Z" fill={W} stroke={K} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx="32" cy="29" r="2.4" fill={B} stroke={K} strokeWidth={1.6} />
      <path d="M28 35 L24 40 H28.5 M36 35 L40 40 H35.5" fill={W} stroke={K} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M30.5 40 L32 45 L33.5 40" fill="#FFC531" stroke={K} strokeWidth={1.6} strokeLinejoin="round" />
    </>
  ),
  dome: (
    <>
      <path d="M7 42 A25 25 0 0 1 57 42 Z" fill={W} stroke={B} strokeWidth={3.5} />
      <path d="M15 42 V31 H21 V42 M24 42 V22 H30 V42 M33 42 V27 H39 V42 M42 42 V33 H48 V42" fill={B} />
      <path d="M8 42 H56" {...stroke} />
      <path d="M22 42 H42 L35 57 H29 Z" fill={K} {...stroke} />
    </>
  ),
  eye: (
    <>
      <path d="M3 32 Q32 5 61 32 Q32 59 3 32 Z" fill={W} {...stroke} />
      <circle cx="32" cy="32" r="12.5" fill={B} {...stroke} />
      <circle cx="32" cy="32" r="5.5" fill={K} />
      <circle cx="28" cy="28" r="2.4" fill={W} />
    </>
  ),
  tv: (
    <>
      <path d="M24 12 L18 4 M40 12 L46 4" {...stroke} fill="none" />
      <rect x="6" y="11" width="52" height="40" rx="9" fill={W} {...stroke} />
      <rect x="12" y="17" width="40" height="28" rx="5" fill={K} />
      <path d="M15 29 Q20 23 25 29 T35 29 T45 29 T50 29" fill="none" stroke={B} strokeWidth={4} strokeLinecap="round" />
      <path d="M15 37 Q20 31 25 37 T35 37 T45 37 T50 37" fill="none" stroke={B} strokeWidth={4} strokeLinecap="round" />
      <path d="M16 51 L13 58 M48 51 L51 58" {...stroke} />
    </>
  ),
  console: (
    <>
      <rect x="12" y="3" width="40" height="58" rx="8" fill="#D9DFEA" {...stroke} />
      <rect x="17" y="8" width="30" height="24" rx="3" fill="#4A5468" />
      <rect x="21" y="12" width="22" height="16" rx="1.5" fill="#9DB5FF" />
      <path d="M23 40 H27 V36 H31 V40 H35 V44 H31 V48 H27 V44 H23 Z" fill={K} transform="translate(-2 0)" />
      <circle cx="40" cy="44" r="3" fill={B} />
      <circle cx="46" cy="39" r="3" fill={B} />
      <path d="M26 54 h5 M35 54 h5" stroke="#4A5468" strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      overflow="visible"
    >
      {ICONS[name]}
    </svg>
  );
}
