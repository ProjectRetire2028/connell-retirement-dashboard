// Formatting helpers. Pure functions, no side effects.

export const fmtMoney = (n) => {
  if (typeof n !== "number" || isNaN(n)) return "\u2014";
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
};

export const fmtMoneyPrecise = (n) => {
  if (typeof n !== "number" || isNaN(n)) return "\u2014";
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const fmtPct = (n, digits = 1) => {
  if (typeof n !== "number" || isNaN(n)) return "\u2014";
  return `${(n * 100).toFixed(digits)}%`;
};

export const fmtNumber = (n) => {
  if (typeof n !== "number" || isNaN(n)) return "\u2014";
  return n.toLocaleString("en-US");
};

// Turn "retirementAgeTarget" into "Retirement Age Target"
export const humanize = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
