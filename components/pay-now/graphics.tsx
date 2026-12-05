/**
 * Inline SVG graphics for the /pay-now page.
 *
 * Drawn as SVG (rather than images) so they stay crisp at any size and need
 * no extra requests. All are decorative and hidden from screen readers.
 * Gradient ids are prefixed `lh-pay-` to stay unique on the page.
 */

interface GraphicProps {
  className?: string;
}

/** Tilted blue payment card with a green "verified" shield (mobile header). */
export function SecureCardIllustration({ className }: GraphicProps) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-pay-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="lh-pay-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <filter id="lh-pay-soft-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1e3a8a" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Card */}
      <g transform="rotate(-14 90 86)" filter="url(#lh-pay-soft-shadow)">
        <rect x="14" y="40" width="148" height="94" rx="14" fill="url(#lh-pay-card)" />
        <path d="M14 54 a14 14 0 0 1 14 -14 h134 v24 H14 Z" fill="#ffffff" fillOpacity="0.12" />
        <rect x="30" y="66" width="112" height="10" rx="5" fill="#dbeafe" />
        <rect x="30" y="100" width="36" height="9" rx="4.5" fill="#bfdbfe" />
      </g>

      {/* Shield with tick */}
      <g filter="url(#lh-pay-soft-shadow)">
        <path
          d="M146 52 C158 60 168 63 178 64 V95 C178 116 164 130 146 138 C128 130 114 116 114 95 V64 C124 63 134 60 146 52 Z"
          fill="url(#lh-pay-shield)"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M130 95 L142 107 L163 84"
          fill="none"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Outlined blue shield with a solid padlock ("Secure Payment"). */
export function ShieldLockGraphic({ className }: GraphicProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-pay-shield-lock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
      </defs>
      <path
        d="M24 4 L40 10 V22 C40 33 33 40.5 24 44 C15 40.5 8 33 8 22 V10 Z"
        fill="#eff6ff"
        stroke="url(#lh-pay-shield-lock)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M19 22 v-3.5 a5 5 0 0 1 10 0 V22" fill="none" stroke="#1e40af" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="16.5" y="21.5" width="15" height="12" rx="2.5" fill="url(#lh-pay-shield-lock)" />
      <circle cx="24" cy="26.6" r="1.7" fill="#ffffff" />
      <rect x="23.25" y="27.4" width="1.5" height="3.2" rx="0.75" fill="#ffffff" />
    </svg>
  );
}

/** Green gradient lightning bolt ("Instant Processing"). */
export function BoltGraphic({ className }: GraphicProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-pay-bolt" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <path d="M28 3 L9 27.5 H22 L18.5 45 L39 19 H26 Z" fill="url(#lh-pay-bolt)" strokeLinejoin="round" />
    </svg>
  );
}

/** Large green circle with a white tick (payment success state). */
export function SuccessCheckGraphic({ className }: GraphicProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-pay-success" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="46" fill="#dcfce7" />
      <circle cx="48" cy="48" r="34" fill="url(#lh-pay-success)" />
      <path
        d="M34 49 L44 59 L63 39"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
