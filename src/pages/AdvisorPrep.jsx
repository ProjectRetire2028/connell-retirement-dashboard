import { useData } from "../context/DataContext";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";

export default function AdvisorPrep() {
  const { data, setData } = useData();

  const updateItem = (group, index, patch) => {
    setData((prev) => ({
      ...prev,
      advisorPrep: {
        ...prev.advisorPrep,
        [group]: prev.advisorPrep[group].map((item, i) =>
          i === index ? { ...item, ...patch } : item
        ),
      },
    }));
  };

  const addItem = (group) => {
    setData((prev) => ({
      ...prev,
      advisorPrep: {
        ...prev.advisorPrep,
        [group]: [...prev.advisorPrep[group], { text: "", done: false }],
      },
    }));
  };

  const removeItem = (group, index) => {
    setData((prev) => ({
      ...prev,
      advisorPrep: {
        ...prev.advisorPrep,
        [group]: prev.advisorPrep[group].filter((_, i) => i !== index),
      },
    }));
  };

  const GROUPS = [
    { id: "cpa", title: "CPA", subtitle: "Tax strategy and planning" },
    { id: "attorney", title: "Attorney", subtitle: "Estate documents" },
    { id: "pension", title: "Pension Office", subtitle: "Benefit confirmations" },
  ];

  return (
    <>
      <PageHeader
        title="Advisor Prep"
        subtitle="Checklists and talking points for each outside advisor."
      />

      {GROUPS.map((g, idx) => {
        const items = data.advisorPrep[g.id];
        const done = items.filter((i) => i.done).length;

        return (
          <div key={g.id}>
            <SectionHeading style={{ marginTop: idx === 0 ? 0 : 36 }}>
              {g.title}
              <span style={styles.sectionMeta}>
                {g.subtitle} · {done}/{items.length} complete
              </span>
            </SectionHeading>

            <Card padding={0}>
              {items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.itemRow,
                    borderBottom:
                      i === items.length - 1 ? "none" : "1px solid var(--line)",
                    opacity: item.done ? 0.55 : 1,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={(e) =>
                      updateItem(g.id, i, { done: e.target.checked })
                    }
                    style={styles.checkbox}
                  />
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) =>
                      updateItem(g.id, i, { text: e.target.value })
                    }
                    placeholder="Talking point…"
                    style={{
                      ...styles.input,
                      textDecoration: item.done ? "line-through" : "none",
                    }}
                  />
                  <button
                    onClick={() => removeItem(g.id, i)}
                    style={styles.removeBtn}
                    title="Remove item"
                  >
                    ×
                  </button>
                </div>
              ))}

              <div style={styles.addRow}>
                <button onClick={() => addItem(g.id)} style={styles.addBtn}>
                  + Add item
                </button>
              </div>
            </Card>
          </div>
        );
      })}

      <div style={{ marginTop: 32, fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>
        Items are editable. Add, remove, or check them off as you work through
        each conversation.
      </div>
    </>
  );
}

const styles = {
  sectionMeta: {
    fontFamily: "var(--font-sans)",
    fontSize: 12,
    color: "var(--muted)",
    fontWeight: 400,
    marginLeft: 12,
    letterSpacing: 0,
  },
  itemRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 16px",
  },
  checkbox: {
    width: 18,
    height: 18,
    cursor: "pointer",
    accentColor: "var(--accent)",
    flexShrink: 0,
  },
  input: {
    flex: 1,
    padding: "6px 8px",
    border: "1px solid transparent",
    borderRadius: 4,
    fontSize: 13,
    fontFamily: "var(--font-sans)",
    background: "transparent",
    color: "var(--ink)",
  },
  removeBtn: {
    background: "transparent",
    border: "none",
    color: "var(--muted)",
    fontSize: 20,
    cursor: "pointer",
    padding: "0 8px",
    lineHeight: 1,
  },
  addRow: {
    padding: "10px 16px",
    borderTop: "1px solid var(--line)",
  },
  addBtn: {
    background: "transparent",
    border: "1px dashed var(--line)",
    color: "var(--muted)",
    padding: "6px 12px",
    borderRadius: 5,
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "var(--font-sans)",
  },
};
