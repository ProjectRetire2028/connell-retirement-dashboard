export default function SectionHeading({ children, style }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-display)",
        fontSize: 20,
        fontWeight: 500,
        letterSpacing: "-0.01em",
        margin: "36px 0 14px",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}
