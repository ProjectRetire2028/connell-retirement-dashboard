import { useData } from "../context/DataContext";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Pill from "../components/Pill";

export default function Decisions() {
  const { data, setData } = useData();

  const updateDecision = (id, patch) => {
    setData((prev) => ({
      ...prev,
      decisions: prev.decisions.map((d) =>
        d.id === id ? { ...d, ...patch } : d
      ),
    }));
  };

  const toneFor = (status) => {
    const s = status.toLowerCase();
    if (s.includes("tbd") || s.includes("pending")) return "warn";
    if (s.includes("leaning")) return "default";
    return "muted";
  };

  const completedCount = data.decisions.filter((d) => d.done).length;

  return (
    <>
      <PageHeader
        title="Decisions"
        subtitle={`${completedCount} of ${data.decisions.length} decisions resolved.`}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {data.decisions.map((d) => (
          <Card key={d.id} style={{ opacity: d.done ? 0.6 : 1 }}>
            <div style={styles.header}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input
                  type="checkbox"
                  checked={d.done}
                  onChange={(e) =>
                    updateDecision(d.id, { done: e.target.checked })
                  }
                  style={styles.checkbox}
                />
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 20,
                    fontWeight: 500,
                    textDecoration: d.done ? "line-through" : "none",
                  }}
                >
                  {d.title}
                </div>
              </div>
              <Pill tone={d.done ? "muted" : toneFor(d.status)}>
                {d.done ? "Resolved" : d.status}
              </Pill>
            </div>

            <div style={{ marginTop: 14 }}>
              <label style={styles.label}>Current status</label>
              <input
                style={styles.input}
                type="text"
                value={d.status}
                onChange={(e) =>
                  updateDecision(d.id, { status: e.target.value })
                }
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <label style={styles.label}>Notes</label>
              <textarea
                style={styles.textarea}
                placeholder="Add notes, pros and cons, questions for the advisor…"
                value={d.notes}
                onChange={(e) =>
                  updateDecision(d.id, { notes: e.target.value })
                }
              />
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    cursor: "pointer",
    accentColor: "var(--accent)",
  },
  label: {
    display: "block",
    fontSize: 12,
    color: "var(--muted)",
    marginBottom: 5,
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    border: "1px solid var(--line)",
    borderRadius: 5,
    fontSize: 13,
    background: "var(--panel)",
    color: "var(--ink)",
    fontFamily: "var(--font-sans)",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: 70,
    padding: 10,
    border: "1px solid var(--line)",
    borderRadius: 5,
    fontSize: 13,
    fontFamily: "var(--font-sans)",
    resize: "vertical",
    background: "var(--panel)",
    color: "var(--ink)",
    boxSizing: "border-box",
  },
};
