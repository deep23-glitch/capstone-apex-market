export const fmt = (n, decimals = 2) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const fmtCurrency = (n) => "$" + fmt(n);

export const fmtPct = (n, showSign = true) => {
  const s = showSign && n > 0 ? "+" : "";
  return `${s}${fmt(n)}%`;
};

export const fmtLargeNum = (n) => {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9)  return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6)  return `$${(n / 1e6).toFixed(2)}M`;
  return fmtCurrency(n);
};

export const fmtChange = (n) => (n >= 0 ? "+" : "") + fmt(n);

export const clsChange = (n) => n >= 0 ? "up" : "down";
