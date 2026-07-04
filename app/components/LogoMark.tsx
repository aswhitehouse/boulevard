/* BASF-style square badge: wordmark top-left, concentric rings bottom-right */
export default function LogoMark({
  className = "h-11 w-11",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="BLVD"
    >
      <rect width="100" height="100" rx="6" fill="var(--color-gold)" />
      <g fill="none" stroke="var(--color-ink)">
        <circle cx="60" cy="63" r="38" strokeWidth="7" />
        <circle cx="60" cy="63" r="24" strokeWidth="6.5" />
        <circle cx="60" cy="63" r="12" strokeWidth="6" />
      </g>
      <circle cx="60" cy="63" r="4" fill="var(--color-ink)" />
      <text
        x="7"
        y="21"
        fill="var(--color-ink)"
        style={{
          fontFamily: "var(--font-anton), sans-serif",
          fontSize: "19px",
          letterSpacing: "0.02em",
        }}
      >
        BLVD
      </text>
    </svg>
  );
}
