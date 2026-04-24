export default function PageHeader({ title, subtitle }) {
  return (
    <header style={{ marginBottom: 32 }}>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 38,
          fontWeight: 500,
          letterSpacing: "-0.015em",
          margin: "0 0 6px",
          lineHeight: 1.1,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <div style={{ color: "var(--muted)", fontSize: 13 }}>{subtitle}</div>
      )}
    </header>
  );
}
