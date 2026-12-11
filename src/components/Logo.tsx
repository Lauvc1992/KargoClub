type WordmarkProps = {
  className?: string;
  color?: string;
  rayColor?: string;
  title?: string;
};

/** Stacked "kargo club" wordmark with three warm light-rays from the top-right of the "o". */
export function Wordmark({ className, color = "#3B4335", rayColor = "#D49B42", title = "kargo club" }: WordmarkProps) {
  return (
    <svg viewBox="0 0 200 112" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <title>{title}</title>
      <g
        fill={color}
        style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
        fontSize="60"
        letterSpacing="-1"
      >
        <text x="0" y="50" textLength="158" lengthAdjust="spacingAndGlyphs">
          kargo
        </text>
        <text x="36" y="104" textLength="126" lengthAdjust="spacingAndGlyphs">
          club
        </text>
      </g>
      <g stroke={rayColor} strokeLinecap="round" fill="none">
        <path d="M163 15 L168 3" strokeWidth="6.5" />
        <path d="M169 24 L182 13" strokeWidth="6.5" />
        <path d="M171 34 L186 31" strokeWidth="6.5" />
      </g>
    </svg>
  );
}

type BadgeProps = {
  className?: string;
  bg?: string;
  fg?: string;
  rayColor?: string;
};

/** Compact "k" + light-rays badge (same geometry as the favicon). */
export function KBadge({ className, bg = "#3B4335", fg = "#F5EFE6", rayColor = "#D49B42" }: BadgeProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      {bg !== "none" && <rect width="64" height="64" rx="16" fill={bg} />}
      <g strokeLinecap="round" fill="none">
        <path d="M19 17 L21 47" stroke={fg} strokeWidth="9" />
        <path d="M22 37 L32 28" stroke={fg} strokeWidth="8.5" />
        <path d="M27 38 L35 45" stroke={fg} strokeWidth="8.5" />
        <g stroke={rayColor} strokeWidth="4.5">
          <path d="M40 22 L43 12" />
          <path d="M43 27 L51 20" />
          <path d="M44 33 L53 32" />
        </g>
      </g>
    </svg>
  );
}
