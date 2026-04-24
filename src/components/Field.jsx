export default function Field({
  label,
  value,
  onChange,
  type = "number",
  step,
  hint,
}) {
  // Percent fields: store 0.03, show "3".
  const isPct = type === "percent";
  const displayValue = isPct ? (value * 100).toString() : value ?? "";

  const handleChange = (e) => {
    const raw = e.target.value;
    if (type === "number") {
      onChange(raw === "" ? 0 : Number(raw));
    } else if (isPct) {
      const n = raw === "" ? 0 : Number(raw);
      onChange(n / 100);
    } else {
      onChange(raw);
    }
  };

  return (
    <div>
      <label style={styles.label}>{label}</label>
      <div style={{ position: "relative" }}>
        <input
          style={{
            ...styles.input,
            paddingRight: isPct ? 28 : 10,
          }}
          type={type === "percent" ? "number" : type}
          step={step ?? (isPct ? "0.1" : undefined)}
          value={displayValue}
          onChange={handleChange}
        />
        {isPct && (
          <span
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--muted)",
              fontSize: 12,
              pointerEvents: "none",
            }}
          >
            %
          </span>
        )}
      </div>
      {hint && (
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
          {hint}
        </div>
      )}
    </div>
  );
}

const styles = {
  label: {
    display: "block",
    fontSize: 12,
    color: "var(--muted)",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    border: "1px solid var(--line)",
    borderRadius: 5,
    fontSize: 13,
    background: "var(--panel)",
    color: "var(--ink)",
    outline: "none",
  },
};
