type MarkProps = { size?: number; className?: string; inverted?: boolean };

/** Keycap mark redrawn from the brand image: rounded square, four facets, T legend. */
export function Mark({ size = 32, className, inverted = false }: MarkProps) {
  const cap = inverted ? "var(--paper)" : "var(--mark-cap, var(--ink))";
  const line = inverted ? "var(--ink)" : "var(--mark-line, var(--paper))";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="96" height="96" rx="18" fill={cap} />
      <rect x="20" y="20" width="60" height="60" rx="10" stroke={line} strokeWidth="3.2" />
      <path d="M5 8 L20 22 M95 8 L80 22 M5 92 L20 78 M95 92 L80 78" stroke={line} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M36 34 H64 V42 H54 V66 H46 V42 H36 Z" fill={line} />
    </svg>
  );
}

export function LogoWord({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={30} inverted={inverted} />
      <span className="t-display text-[1.35rem] leading-none">tasta</span>
    </span>
  );
}
