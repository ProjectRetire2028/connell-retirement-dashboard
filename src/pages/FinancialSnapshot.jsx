import { useData } from "../context/DataContext";
import { fmtMoney } from "../utils/format";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import Stat from "../components/Stat";
import Grid from "../components/Grid";

export default function FinancialSnapshot() {
  const { data } = useData();
  const { assets } = data;

  // For the composition bar: liquid + illiquid assets vs. debt.
  const liquid = assets.balance401a + assets.cashSavings;
  const illiquid = assets.homeEquity;
  const totalAssets = liquid + illiquid;
  const liquidPct = (liquid / totalAssets) * 100;
  const illiquidPct = (illiquid / totalAssets) * 100;

  return (
    <>
      <PageHeader
        title="Financial Snapshot"
        subtitle="Where the money sits today."
      />

      <Grid cols={3}>
        <Stat
          label="401(a)"
          value={fmtMoney(assets.balance401a)}
          sub="Retirement account"
        />
        <Stat
          label="Cash Savings"
          value={fmtMoney(assets.cashSavings)}
          sub="Liquid reserves"
        />
        <Stat
          label="Home Equity"
          value={fmtMoney(assets.homeEquity)}
          sub="Home value minus mortgage"
        />
      </Grid>

      <div style={{ height: 14 }} />

      <Grid cols={3}>
        <Stat label="Home Value" value={fmtMoney(assets.homeValue)} />
        <Stat
          label="Mortgage Balance"
          value={fmtMoney(assets.mortgageBalance)}
        />
        <Stat
          label="Total Net Worth"
          value={fmtMoney(assets.totalNetWorth)}
          accent
        />
      </Grid>

      <SectionHeading>Asset Composition</SectionHeading>
      <Card>
        <div style={{ display: "flex", height: 14, borderRadius: 4, overflow: "hidden" }}>
          <div
            style={{
              width: `${liquidPct}%`,
              background: "var(--accent)",
            }}
            title={`Liquid: ${fmtMoney(liquid)}`}
          />
          <div
            style={{
              width: `${illiquidPct}%`,
              background: "var(--accent-soft)",
              borderLeft: "1px solid var(--panel)",
            }}
            title={`Illiquid: ${fmtMoney(illiquid)}`}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 16,
            fontSize: 13,
          }}
        >
          <div>
            <span style={styles.swatch("var(--accent)")} />
            Liquid (401(a) + cash)
            <span style={styles.figure}>
              {fmtMoney(liquid)} · {liquidPct.toFixed(0)}%
            </span>
          </div>
          <div>
            <span style={styles.swatch("var(--accent-soft)")} />
            Illiquid (home equity)
            <span style={styles.figure}>
              {fmtMoney(illiquid)} · {illiquidPct.toFixed(0)}%
            </span>
          </div>
        </div>
      </Card>

      <SectionHeading>Balance Sheet</SectionHeading>
      <Card padding={0}>
        <table style={styles.table}>
          <tbody>
            <Row label="401(a)" value={assets.balance401a} />
            <Row label="Cash Savings" value={assets.cashSavings} />
            <Row label="Home Value" value={assets.homeValue} />
            <Row
              label="Mortgage Balance"
              value={-assets.mortgageBalance}
              negative
            />
            <Row label="Home Equity" value={assets.homeEquity} muted />
            <Row
              label="Total Net Worth"
              value={assets.totalNetWorth}
              bold
              last
            />
          </tbody>
        </table>
      </Card>
    </>
  );
}

function Row({ label, value, negative, bold, muted, last }) {
  return (
    <tr>
      <td
        style={{
          padding: "14px 20px",
          borderBottom: last ? "none" : "1px solid var(--line)",
          fontWeight: bold ? 600 : 400,
          color: muted ? "var(--muted)" : "var(--ink)",
          fontSize: muted ? 12 : 14,
        }}
      >
        {label}
      </td>
      <td
        style={{
          padding: "14px 20px",
          borderBottom: last ? "none" : "1px solid var(--line)",
          textAlign: "right",
          fontFamily: bold ? "var(--font-display)" : "var(--font-sans)",
          fontSize: bold ? 18 : 14,
          fontWeight: bold ? 500 : 400,
          color: negative ? "var(--warn)" : "var(--ink)",
        }}
      >
        {fmtMoney(Math.abs(value))}
        {negative ? " −" : ""}
      </td>
    </tr>
  );
}

const styles = {
  swatch: (color) => ({
    display: "inline-block",
    width: 10,
    height: 10,
    borderRadius: 2,
    background: color,
    marginRight: 8,
    verticalAlign: "middle",
  }),
  figure: { color: "var(--muted)", marginLeft: 10 },
  table: { width: "100%", borderCollapse: "collapse" },
};
