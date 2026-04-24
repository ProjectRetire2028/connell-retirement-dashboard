// Single source of truth for the Connell Retirement Dashboard.
// All pages read from and write to this shape via DataContext.

export const initialData = {
  profile: {
    currentAge: 56,
    retirementAgeTarget: 58,
    retirementDateTarget: "August 2028",
    lifeExpectancyDan: 89,
    lifeExpectancyLori: 93,
  },

  assets: {
    balance401a: 1450362,
    homeValue: 450000,
    mortgageBalance: 100000,
    homeEquity: 350000,
    cashSavings: 97000,
    totalNetWorth: 1897362,
  },

  incomeSources: {
    local98PensionMonthly: 2598,
    supplementalBenefitMonthly: 2000,
    supplementalStartAge: 58,
    supplementalEndAge: 63,
    nebfMonthly: 990,
    nebfStartAge: 65,
    ibewInternationalMonthly: 141,
    ibewInternationalStartAge: 65,
  },

  socialSecurityDan: {
    ssDan62: 2775,
    ssDan67: 3958,
    ssDan70: 4910,
    ssDanSelectedClaimAge: 62,
  },

  socialSecurityLori: {
    ssLori62: 1093,
    ssLori67: 1553,
    ssLori70: 1926,
  },

  incomeAddons: {
    loriIncomeMonthly: 1000,
    yogaIncomeMonthly: 500,
  },

  spending: {
    targetMonthlySpending: 8000,
    essentialMonthlySpending: 5000,
    discretionaryMonthlySpending: 3000,
    travelBudgetAnnual: 12000,
    secondHomeBudgetAnnual: 0,
  },

  assumptions: {
    inflationRate: 0.03,
    portfolioReturnRate: 0.07,
    taxBracketTarget: 0.22,
    boldinSuccessRate: 0.99,
  },

  rothStrategy: {
    yearlyConversionTarget: 149000,
    conversionStartAge: 58,
    conversionEndAge: 72,
    totalRecommendedConversions: 6,
    estimatedLifetimeTaxSavings: 709216,
  },

  phases: [
    {
      id: 1,
      label: "Phase 1",
      ageRange: "58\u201363",
      sources: {
        "Local 98 Pension": 2598,
        "Supplemental Benefit": 2000,
        "401(a) Withdrawal": 2500,
        "Lori Income": 1000,
        "Yoga Income": 500,
      },
      total: 8598,
    },
    {
      id: 2,
      label: "Phase 2",
      ageRange: "63\u201365",
      sources: {
        "Local 98 Pension": 2598,
        "Social Security (Dan)": 2775,
        "401(a) Withdrawal": 2000,
        "Lori Income": 1000,
        "Yoga Income": 500,
      },
      total: 8873,
    },
    {
      id: 3,
      label: "Phase 3",
      ageRange: "65+",
      sources: {
        "Local 98 Pension": 2598,
        "NEBF": 990,
        "IBEW International": 141,
        "Social Security (Dan)": 2775,
        "401(a) Withdrawal": 1500,
        "Lori Income": 1000,
        "Yoga Income": 500,
      },
      total: 9504,
    },
  ],

  decisions: [
    { id: "pension", title: "Pension survivor option", status: "Leaning Straight Life", notes: "", done: false },
    { id: "ssclaim", title: "Social Security claiming age", status: "Leaning 62", notes: "", done: false },
    { id: "water",   title: "Vacation / water house",     status: "TBD", notes: "", done: false },
    { id: "trust",   title: "Trust structure",            status: "Pending", notes: "", done: false },
    { id: "hearing", title: "Hearing aids",               status: "Recommended", notes: "", done: false },
  ],

  advisorPrep: {
    cpa: [
      { text: "Review Roth conversion strategy between ages 58 and 73", done: false },
      { text: "Evaluate RMD planning and tax bracket management", done: false },
      { text: "Review Social Security timing and earnings test", done: false },
    ],
    attorney: [
      { text: "Revocable living trust", done: false },
      { text: "Pour-over will", done: false },
      { text: "Healthcare power of attorney", done: false },
      { text: "Financial power of attorney", done: false },
      { text: "Charitable giving intentions", done: false },
    ],
    pension: [
      { text: "Confirm benefit options at 30 credits", done: false },
      { text: "Confirm supplemental benefit at 88 points", done: false },
      { text: "Confirm healthcare bridge details ages 58\u201365", done: false },
      { text: "Confirm Medicare Advantage through IBX at 65", done: false },
    ],
  },
};
