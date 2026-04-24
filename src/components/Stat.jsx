import Card from "./Card";

export default function Stat({ label, value, sub, accent = false }) {
  return (
    <Card>
      <div
        style={{
          fontSize: 11,
          color: "var(--muted)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          color: accent ? "var(--accent)" : "var(--ink)",
          lineHeight: 1.15,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 8 }}>
          {sub}
        </div>
      )}
    </Card>
  );
}
