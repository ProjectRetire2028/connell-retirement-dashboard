export default function Card({ children, style, padding = 20 }) {
  return (
    <div
      style={{
        background: "var(--panel)",
        border: "1px solid var(--line)",
        borderRadius: 8,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
