import { useData } from "../context/DataContext";
import { fmtMoney } from "../utils/format";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import Grid from "../components/Grid";

export default function IncomeTimeline() {
  const { data } = useData();
  const { phases, spending } = data;

  // Collect every unique income source across all phases so the
  // comparison table has a consistent set of rows.
  const allSources = Array.from(
    new Set(phases.flatMap((p) => Object.keys(p.sources)))
  );

  return (
    <>
      <PageHeader
        title="Income Timeline"
        subtitle="How monthly income shifts across the three retirement phases."
      />

      <Grid cols={3}>
        {phases.map((p) => {
          const surplus = p.total - spending.targetMonthlySpending;
          return (
            <Card key={p.id}>
              <div style={styles.phaseLabel}>
                {p.label} · Age {p.ageRange}
              </div>
              <div style={styles.phaseTotal}>{fmtMoney(p.total)}</div>
              <div style={styles.phaseSub}>monthly income</div>

              <div style={{ marginTop: 16 }}>
                {Object.entries(p.sources).map(([name, amount]) => (
                  <div key={name} style={styles.sourceRow}>
                    <span>{name}</span>
                    <span style={{ color: "var(--muted)" }}>
                      {fmtMoney(amount)}
                    </span>
                  </div>
                ))}
              </div>

              <div style={styles.totalRow}>
                <span>Total</span>
                <span>{fmtMoney(p.total)}</span>
              </div>

              <div
                style={{
                  marginTop: 10,
                  fontSize: 12,
                  color: surplus >= 0 ? "var(--accent)" : "var(--warn)",
                }}
              >
                {surplus >= 0 ? "+" : ""}
                {fmtMoney(surplus)} vs. {fmtMoney(spending.targetMonthlySpending)} target
              </div>
            </Card>
          );
        })}
      </Grid>

      <SectionHeading>Source-by-Source Comparison</SectionHeading>
      <Card padding={0}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Income Source</th>
              {phases.map((p) => (
                <th key={p.id} style={{ ...styles.th, textAlign: "right" }}>
                  {p.label} · {p.ageRange}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allSources.map((src) => (
              <tr key={src}>
                <td style={styles.td}>{src}</td>
                {phases.map((p) => {
                  const val = p.sources[src];
                  return (
                    <td
                      key={p.id}
                      style={{
                        ...styles.td,
                        textAlign: "right",
                        color: val ? "var(--ink)" : "var(--muted)",
                      }}
                    >
                      {val ? fmtMoney(val) : "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td style={{ ...styles.td, ...styles.totalCell }}>Total</td>
              {phases.map((p) => (
                <td
                  key={p.id}
                  style={{
                    ...styles.td,
                    ...styles.totalCell,
                    textAlign: "right",
                  }}
                >
                  {fmtMoney(p.total)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 24, fontSize: 12, color: "var(--muted)" }}>
        A dash (—) means that income source is not active during that phase.
      </div>
    </>
  );
}

const styles = {
  phaseLabel: {
    fontSize: 11,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: 8,
  },
  phaseTotal: {
    fontFamily: "var(--font-display)",
    fontSize: 30,
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
  phaseSub: { fontSize: 12, color: "var(--muted)", marginTop: 2 },
  sourceRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0",
    fontSize: 13,
    borderBottom: "1px solid var(--line)",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0 0",
    marginTop: 6,
    fontWeight: 600,
    fontSize: 13,
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    padding: "12px 16px",
    borderBottom: "1px solid var(--line)",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "var(--muted)",
    fontWeight: 500,
  },
  td: {
    padding: "12px 16px",
    borderBottom: "1px solid var(--line)",
    fontSize: 13,
  },
  totalCell: {
    fontWeight: 600,
    fontFamily: "var(--font-display)",
    fontSize: 15,
    borderBottom: "none",
  },
};
