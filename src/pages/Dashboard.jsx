import { useData } from "../context/DataContext";
import { fmtMoney, fmtPct } from "../utils/format";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import Stat from "../components/Stat";
import Grid from "../components/Grid";

export default function Dashboard() {
  const { data } = useData();
  const { profile, assets, assumptions, phases, rothStrategy, spending } = data;

  const yearsToRetirement = profile.retirementAgeTarget - profile.currentAge;
  const phase1Surplus = phases[0].total - spending.targetMonthlySpending;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="A calm overview of where the plan stands today."
      />

      <Grid cols={3}>
        <Stat
          label="Retirement Target"
          value={profile.retirementDateTarget}
          sub={`Age ${profile.retirementAgeTarget} — ${yearsToRetirement} years out`}
        />
        <Stat
          label="Total Net Worth"
          value={fmtMoney(assets.totalNetWorth)}
          sub="Across all accounts"
        />
        <Stat
          label="Boldin Success Rate"
          value={fmtPct(assumptions.boldinSuccessRate, 0)}
          sub="Plan holds in nearly every scenario"
          accent
        />
      </Grid>

      <SectionHeading>Retirement Readiness</SectionHeading>
      <Card>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75 }}>
          With <strong>{fmtMoney(assets.balance401a)}</strong> in the 401(a), a
          Local 98 pension, supplemental benefit, and Social Security layered
          in over time, the plan shows a Phase 1 monthly income of{" "}
          <strong>{fmtMoney(phases[0].total)}</strong> against a target spend
          of <strong>{fmtMoney(spending.targetMonthlySpending)}</strong> — a
          surplus of{" "}
          <strong style={{ color: "var(--accent)" }}>
            {fmtMoney(phase1Surplus)}/mo
          </strong>
          . Boldin projects success at{" "}
          {fmtPct(assumptions.boldinSuccessRate, 0)}.
        </p>
      </Card>

      <SectionHeading>Income by Phase</SectionHeading>
      <Grid cols={3}>
        {phases.map((p) => {
          const surplus = p.total - spending.targetMonthlySpending;
          return (
            <Card key={p.id}>
              <div style={styles.phaseLabel}>
                {p.label} · Age {p.ageRange}
              </div>
              <div style={styles.phaseTotal}>{fmtMoney(p.total)}</div>
              <div style={styles.phaseMeta}>
                {Object.keys(p.sources).length} income sources
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 12,
                  color: surplus >= 0 ? "var(--accent)" : "var(--warn)",
                }}
              >
                {surplus >= 0 ? "+" : ""}
                {fmtMoney(surplus)} vs. target
              </div>
            </Card>
          );
        })}
      </Grid>

      <SectionHeading>Roth Conversion Highlight</SectionHeading>
      <Card>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          <div>
            <div style={styles.miniLabel}>Window</div>
            <div style={styles.miniValue}>
              Age {rothStrategy.conversionStartAge} →{" "}
              {rothStrategy.conversionEndAge}
            </div>
          </div>
          <div>
            <div style={styles.miniLabel}>Annual Target</div>
            <div style={styles.miniValue}>
              {fmtMoney(rothStrategy.yearlyConversionTarget)}
            </div>
          </div>
          <div>
            <div style={styles.miniLabel}>Est. Lifetime Tax Savings</div>
            <div style={{ ...styles.miniValue, color: "var(--accent)" }}>
              {fmtMoney(rothStrategy.estimatedLifetimeTaxSavings)}
            </div>
          </div>
        </div>
      </Card>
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
    fontSize: 26,
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
  phaseMeta: { fontSize: 12, color: "var(--muted)", marginTop: 6 },
  miniLabel: {
    fontSize: 11,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: 6,
  },
  miniValue: {
    fontFamily: "var(--font-display)",
    fontSize: 22,
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
};
