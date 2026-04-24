const TONES = {
  default: { bg: "var(--accent-soft)", fg: "var(--accent)" },
  warn:    { bg: "#f5e9df", fg: "var(--warn)" },
  muted:   { bg: "#eeece6", fg: "var(--muted)" },
};

export default function Pill({ children, tone = "default" }) {
  const t = TONES[tone] ?? TONES.default;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 11,
        background: t.bg,
        color: t.fg,
        fontWeight: 500,
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </span>
  );
}
