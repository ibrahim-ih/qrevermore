/**
 * Brand mark (the same drawing as app/icon.svg): a QR finder pattern ("eye") holding the
 * infinity sign, for codes that work forever. A filled tile, so it reads on light and dark
 * backgrounds alike. Decorative: the name is next to it. Never mirrored in RTL.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <rect width="64" height="64" rx="14" fill="#059669" />
      <rect
        x="13"
        y="13"
        width="38"
        height="38"
        rx="11"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
      />
      <path
        d="M32 32c-2.5-3.5-5-5-7.5-5a5 5 0 0 0 0 10c2.5 0 5-1.5 7.5-5s5-5 7.5-5a5 5 0 0 1 0 10c-2.5 0-5-1.5-7.5-5z"
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
