const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "inputs",    label: "Inputs & Assumptions" },
  { id: "snapshot",  label: "Financial Snapshot" },
  { id: "timeline",  label: "Income Timeline" },
  { id: "roth",      label: "Roth Conversions" },
  { id: "decisions", label: "Decisions" },
  { id: "advisor",   label: "Advisor Prep" },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.brand}>Connell</div>
      <div style={styles.brandSub}>Retirement Dashboard</div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map((item) => {
          const active = item.id === activePage;
          return (
            <button
              key={item.id}
              style={{
                ...styles.navBtn,
                background: active ? "var(--accent-soft)" : "transparent",
                color: active ? "var(--accent)" : "var(--ink)",
                fontWeight: active ? 600 : 450,
              }}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={styles.footer}>
        Private planning tool.<br />Not a substitute for CPA or attorney advice.
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 240,
    borderRight: "1px solid var(--line)",
    padding: "28px 20px",
    position: "sticky",
    top: 0,
    height: "100vh",
    background: "var(--panel)",
    display: "flex",
    flexDirection: "column",
  },
  brand: {
    fontFamily: "var(--font-display)",
    fontSize: 24,
    letterSpacing: "-0.01em",
  },
  brandSub: {
    fontSize: 11,
    color: "var(--muted)",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    marginBottom: 32,
  },
  navBtn: {
    textAlign: "left",
    border: "none",
    padding: "9px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13.5,
  },
  footer: {
    marginTop: "auto",
    fontSize: 11,
    color: "var(--muted)",
    lineHeight: 1.5,
    paddingTop: 24,
    borderTop: "1px solid var(--line)",
  },
};
