import { useData } from "../context/DataContext";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import Field from "../components/Field";
import Grid from "../components/Grid";

export default function Inputs() {
  const { data, updateSection } = useData();

  // Helper: update one key in a section.
  const upd = (section) => (key) => (value) =>
    updateSection(section, { [key]: value });

  const p  = upd("profile");
  const a  = upd("assets");
  const i  = upd("incomeSources");
  const sp = upd("spending");
  const as = upd("assumptions");

  return (
    <>
      <PageHeader
        title="Inputs & Assumptions"
        subtitle="Edit the numbers that drive every other page."
      />

      <SectionHeading style={{ marginTop: 0 }}>Profile</SectionHeading>
      <Card>
        <Grid cols={2} gap={18}>
          <Field
            label="Current age (Dan)"
            value={data.profile.currentAge}
            onChange={p("currentAge")}
          />
          <Field
            label="Retirement age target"
            value={data.profile.retirementAgeTarget}
            onChange={p("retirementAgeTarget")}
          />
          <Field
            label="Retirement date target"
            type="text"
            value={data.profile.retirementDateTarget}
            onChange={p("retirementDateTarget")}
          />
          <div />
          <Field
            label="Life expectancy (Dan)"
            value={data.profile.lifeExpectancyDan}
            onChange={p("lifeExpectancyDan")}
          />
          <Field
            label="Life expectancy (Lori)"
            value={data.profile.lifeExpectancyLori}
            onChange={p("lifeExpectancyLori")}
          />
        </Grid>
      </Card>

      <SectionHeading>Assets</SectionHeading>
      <Card>
        <Grid cols={2} gap={18}>
          <Field
            label="401(a) balance"
            value={data.assets.balance401a}
            onChange={a("balance401a")}
          />
          <Field
            label="Cash savings"
            value={data.assets.cashSavings}
            onChange={a("cashSavings")}
          />
          <Field
            label="Home value"
            value={data.assets.homeValue}
            onChange={a("homeValue")}
          />
          <Field
            label="Mortgage balance"
            value={data.assets.mortgageBalance}
            onChange={a("mortgageBalance")}
          />
          <Field
            label="Home equity"
            value={data.assets.homeEquity}
            onChange={a("homeEquity")}
            hint="Home value minus mortgage"
          />
          <Field
            label="Total net worth"
            value={data.assets.totalNetWorth}
            onChange={a("totalNetWorth")}
          />
        </Grid>
      </Card>

      <SectionHeading>Income Sources (Monthly)</SectionHeading>
      <Card>
        <Grid cols={2} gap={18}>
          <Field
            label="Local 98 pension"
            value={data.incomeSources.local98PensionMonthly}
            onChange={i("local98PensionMonthly")}
          />
          <Field
            label="Supplemental benefit"
            value={data.incomeSources.supplementalBenefitMonthly}
            onChange={i("supplementalBenefitMonthly")}
          />
          <Field
            label="Supplemental start age"
            value={data.incomeSources.supplementalStartAge}
            onChange={i("supplementalStartAge")}
          />
          <Field
            label="Supplemental end age"
            value={data.incomeSources.supplementalEndAge}
            onChange={i("supplementalEndAge")}
          />
          <Field
            label="NEBF monthly"
            value={data.incomeSources.nebfMonthly}
            onChange={i("nebfMonthly")}
          />
          <Field
            label="NEBF start age"
            value={data.incomeSources.nebfStartAge}
            onChange={i("nebfStartAge")}
          />
          <Field
            label="IBEW International monthly"
            value={data.incomeSources.ibewInternationalMonthly}
            onChange={i("ibewInternationalMonthly")}
          />
          <Field
            label="IBEW International start age"
            value={data.incomeSources.ibewInternationalStartAge}
            onChange={i("ibewInternationalStartAge")}
          />
        </Grid>
      </Card>

      <SectionHeading>Spending</SectionHeading>
      <Card>
        <Grid cols={2} gap={18}>
          <Field
            label="Target monthly spending"
            value={data.spending.targetMonthlySpending}
            onChange={sp("targetMonthlySpending")}
          />
          <Field
            label="Essential monthly spending"
            value={data.spending.essentialMonthlySpending}
            onChange={sp("essentialMonthlySpending")}
          />
          <Field
            label="Discretionary monthly"
            value={data.spending.discretionaryMonthlySpending}
            onChange={sp("discretionaryMonthlySpending")}
          />
          <Field
            label="Travel budget (annual)"
            value={data.spending.travelBudgetAnnual}
            onChange={sp("travelBudgetAnnual")}
          />
          <Field
            label="Second home budget (annual)"
            value={data.spending.secondHomeBudgetAnnual}
            onChange={sp("secondHomeBudgetAnnual")}
          />
        </Grid>
      </Card>

      <SectionHeading>Planning Assumptions</SectionHeading>
      <Card>
        <Grid cols={2} gap={18}>
          <Field
            label="Inflation rate"
            type="percent"
            value={data.assumptions.inflationRate}
            onChange={as("inflationRate")}
          />
          <Field
            label="Portfolio return rate"
            type="percent"
            value={data.assumptions.portfolioReturnRate}
            onChange={as("portfolioReturnRate")}
          />
          <Field
            label="Target tax bracket"
            type="percent"
            value={data.assumptions.taxBracketTarget}
            onChange={as("taxBracketTarget")}
          />
          <Field
            label="Boldin success rate"
            type="percent"
            value={data.assumptions.boldinSuccessRate}
            onChange={as("boldinSuccessRate")}
          />
        </Grid>
      </Card>

      <div style={{ marginTop: 28, fontSize: 12, color: "var(--muted)" }}>
        Changes are saved in memory for this session and reflected live on
        every other page. Values reset on page refresh.
      </div>
    </>
  );
}
