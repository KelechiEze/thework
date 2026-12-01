import s from "./Hero.module.css";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? s.logoMark}
      viewBox="0 0 38 28"
      fill="none"
      aria-hidden="true"
    >
      {/* light-blue pixel shards */}
      <path d="M1 9.5 9.6 4.2l5.2 5.6-8.4 4.9L1 9.5Z" fill="#97C7FF" />
      <path d="M13.2 1.6 21 0l1.6 6.6-7.4 2.1-2-7.1Z" fill="#97C7FF" />
      <path d="M22.6 2.4 29 4.6l-2.5 5.2-5.3-1.9 1.4-5.5Z" fill="#B9D9FF" />
      {/* royal-blue arch */}
      <path
        d="M6.8 27.4c-.2-9.6 6.6-16.5 15.6-16.6 6-.1 11.6 3 14.6 8.5l-7.6 3.9c-1.6-3-4.3-4.6-7.2-4.5-4.4.1-7.5 3.6-7.4 8.7H6.8Z"
        fill="#3552EC"
      />
      <path
        d="M10.2 17.6c2.6-4 7-6.6 12.2-6.7 2.6 0 5.2.6 7.4 1.9l-3.4 6.4c-1.2-.7-2.6-1-4-1-2.6.1-4.8 1.3-6.2 3.2l-6-3.8Z"
        fill="#2443D6"
      />
    </svg>
  );
}
