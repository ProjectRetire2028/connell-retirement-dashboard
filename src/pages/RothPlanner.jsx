import { useData } from "../context/DataContext";
import { fmtMoney } from "../utils/format";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import Stat from "../components/Stat";
import Grid from "../components/Grid";

export default function RothPlanner() {
  const { data } = useData();
  const { rothStrategy, assumptions } = data;

  // Build yearly rows from conversionStartAge to conversionEndAge.
  // "Recommended" flag marks the first N years per totalRecommendedConversions.
  const years = [];
  for (
    let age = rothStrategy.conversionStartAge;
    age <= rothStrategy.conversionEndAge;
    age++
  ) {
    const yearIndex = age - rothStrategy.conversionStartAge;
    const recommended = yearIndex < rothStrategy.totalRecommendedConversions;
    const estTax = recommended
      ? rothStrategy.yearlyConversionTarget * assumptions.taxBracketTarget
      : 0;
    years.push({
      age,
      amount: recommended ? rothStrategy.yearlyConversionTarget : 0,
      estTax,
      recommended,
    });
  }

  const totalConverted = years.reduce((s, y) => s + y.amount, 0);
  const totalTaxPaid = years.reduce((s, y) => s + y.estTax, 0);

  return (
    <>
      <PageHeader
        title="Roth Conversion Planner"
        subtitle="The early retirement window is where the real tax savings live."
      />

      <Grid cols={3}>
        <Stat
          label="Conversion Window"
          value={`Age ${rothStrategy.conversionStartAge}–${rothStrategy.conversionEndAge}`}
          sub={`${rothStrategy.totalRecommendedConversions} recommended conversion years`}
        />
        <Stat
          label="Annual Target"
          value={fmtMoney(rothStrategy.yearlyConversionTarget)}
          sub={`Fills the ${(assumptions.taxBracketTarget * 100).toFixed(0)}% bracket`}
        />
        <Stat
          label="Est. Lifetime Tax Savings"
          value={fmtMoney(rothStrategy.estimatedLifetimeTaxSavings)}
          accent
          sub="From Boldin projections"
        />
      </Grid>

      <SectionHeading>Why the Early Years Matter</SectionHeading>
      <Card>
        <p style={{ margin: 0, lineHeight: 1.75, fontSize: 14 }}>
          Between retirement at age {rothStrategy.conversionStartAge} and
          Social Security / RMDs kicking in, taxable income drops sharply.
          That gap is the window to move money from the 401(a) into a Roth
          while paying tax at a lower bracket. Once Social Security starts at
          62 and RMDs begin at 73, the same dollars would convert at a higher
          marginal rate — or worse, compound inside a taxable account that
          Lori or the boys would inherit with a tax bill attached. Boldin
          estimates this strategy saves{" "}
          <strong style={{ color: "var(--accent)" }}>
            {fmtMoney(rothStrategy.estimatedLifetimeTaxSavings)}
          </strong>{" "}
          over the plan's lifetime.
        </p>
      </Card>

      <SectionHeading>Year-by-Year Plan</SectionHeading>
      <Card padding={0}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Age</th>
              <th style={styles.th}>Conversion Amount</th>
              <th style={styles.th}>Est. Tax (at {(assumptions.taxBracketTarget * 100).toFixed(0)}%)</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {years.map((y) => (
              <tr
                key={y.age}
                style={{
                  background: y.recommended ? "var(--accent-soft)" : "transparent",
                }}
              >
                <td style={styles.td}>{y.age}</td>
                <td style={styles.td}>
                  {y.amount > 0 ? fmtMoney(y.amount) : "—"}
                </td>
                <td style={styles.td}>
                  {y.estTax > 0 ? fmtMoney(y.estTax) : "—"}
                </td>
                <td style={styles.td}>
                  <span
                    style={{
                      fontSize: 11,
                      color: y.recommended ? "var(--accent)" : "var(--muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {y.recommended ? "Recommended" : "Hold"}
                  </span>
                </td>
              </tr>
            ))}
            <tr>
              <td style={{ ...styles.td, ...styles.totalCell }}>Totals</td>
              <td style={{ ...styles.td, ...styles.totalCell }}>
                {fmtMoney(totalConverted)}
              </td>
              <td style={{ ...styles.td, ...styles.totalCell }}>
                {fmtMoney(totalTaxPaid)}
              </td>
              <td style={{ ...styles.td, ...styles.totalCell }} />
            </tr>
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 24, fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>
        Estimates only. Actual tax impact depends on other taxable income,
        IRMAA thresholds, state tax, and the current year's federal brackets.
        Confirm with your CPA before any conversion.
      </div>
    </>
  );
}

const styles = {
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
