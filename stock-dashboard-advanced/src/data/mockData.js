// ─── Core constants ────────────────────────────────────────────────────────────
export const TICKERS = ["AAPL", "MSFT", "GOOGL", "NVDA", "TSLA", "AMZN"];

export const STOCK_INFO = {
  AAPL:  { name: "Apple Inc.",         color: "#4ade80", sector: "Technology",            exchange: "NASDAQ", pe: 29.4, mktCap: "2.94T", eps: 6.43, week52High: 199.62, week52Low: 164.08, avgVol: "58.2M", beta: 1.21 },
  MSFT:  { name: "Microsoft Corp.",    color: "#60a5fa", sector: "Technology",            exchange: "NASDAQ", pe: 36.8, mktCap: "3.09T", eps: 11.28, week52High: 430.82, week52Low: 362.90, avgVol: "22.1M", beta: 0.90 },
  GOOGL: { name: "Alphabet Inc.",      color: "#f59e0b", sector: "Technology",            exchange: "NASDAQ", pe: 24.7, mktCap: "2.19T", eps: 7.12, week52High: 193.31, week52Low: 130.67, avgVol: "24.8M", beta: 1.06 },
  NVDA:  { name: "NVIDIA Corp.",       color: "#a78bfa", sector: "Technology",            exchange: "NASDAQ", pe: 72.1, mktCap: "2.16T", eps: 12.14, week52High: 974.00, week52Low: 427.14, avgVol: "42.5M", beta: 1.65 },
  TSLA:  { name: "Tesla Inc.",         color: "#f87171", sector: "Consumer Discretionary",exchange: "NASDAQ", pe: 48.2, mktCap: "793.1B", eps: 5.16, week52High: 299.29, week52Low: 138.80, avgVol: "95.4M", beta: 2.23 },
  AMZN:  { name: "Amazon.com Inc.",    color: "#34d399", sector: "Consumer Discretionary",exchange: "NASDAQ", pe: 54.1, mktCap: "2.01T", eps: 3.55, week52High: 201.20, week52Low: 118.35, avgVol: "44.7M", beta: 1.14 },
};

// ─── Price generator ──────────────────────────────────────────────────────────
function generatePrices(base, length, volatility = 0.015) {
  const prices = [base];
  for (let i = 1; i < length; i++) {
    const change = prices[i - 1] * (1 + (Math.random() - 0.495) * volatility);
    prices.push(parseFloat(change.toFixed(2)));
  }
  return prices;
}

function generateCandlestick(base, length, volatility = 0.015) {
  const candles = [];
  let prev = base;
  for (let i = 0; i < length; i++) {
    const open = prev;
    const close = parseFloat((open * (1 + (Math.random() - 0.495) * volatility)).toFixed(2));
    const high = parseFloat((Math.max(open, close) * (1 + Math.random() * volatility * 0.5)).toFixed(2));
    const low = parseFloat((Math.min(open, close) * (1 - Math.random() * volatility * 0.5)).toFixed(2));
    candles.push({ open, high, low, close });
    prev = close;
  }
  return candles;
}

function timeLabels(count, unit = "hour") {
  const labels = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now);
    if (unit === "hour")  d.setHours(now.getHours() - i);
    if (unit === "day")   d.setDate(now.getDate() - i);
    if (unit === "week")  d.setDate(now.getDate() - i * 7);
    if (unit === "month") d.setMonth(now.getMonth() - i);
    if (unit === "hour")  labels.push(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    if (unit === "day")   labels.push(d.toLocaleDateString([], { month: "short", day: "numeric" }));
    if (unit === "week")  labels.push(d.toLocaleDateString([], { month: "short", day: "numeric" }));
    if (unit === "month") labels.push(d.toLocaleDateString([], { month: "short", year: "2-digit" }));
  }
  return labels;
}

export const PRICE_DATA = {
  AAPL:  { base: 189.30, "1D": generatePrices(188.10, 26, 0.008), "1W": generatePrices(182.50, 7, 0.018), "1M": generatePrices(174.00, 30, 0.022), "3M": generatePrices(155.00, 90, 0.025) },
  MSFT:  { base: 415.20, "1D": generatePrices(413.00, 26, 0.007), "1W": generatePrices(400.50, 7, 0.016), "1M": generatePrices(385.00, 30, 0.020), "3M": generatePrices(355.00, 90, 0.024) },
  GOOGL: { base: 175.80, "1D": generatePrices(174.20, 26, 0.009), "1W": generatePrices(168.00, 7, 0.017), "1M": generatePrices(160.00, 30, 0.021), "3M": generatePrices(140.00, 90, 0.026) },
  NVDA:  { base: 875.40, "1D": generatePrices(870.00, 26, 0.012), "1W": generatePrices(820.00, 7, 0.025), "1M": generatePrices(750.00, 30, 0.030), "3M": generatePrices(600.00, 90, 0.040) },
  TSLA:  { base: 248.50, "1D": generatePrices(245.00, 26, 0.014), "1W": generatePrices(230.00, 7, 0.030), "1M": generatePrices(210.00, 30, 0.035), "3M": generatePrices(180.00, 90, 0.045) },
  AMZN:  { base: 192.40, "1D": generatePrices(190.00, 26, 0.009), "1W": generatePrices(183.00, 7, 0.018), "1M": generatePrices(175.00, 30, 0.022), "3M": generatePrices(155.00, 90, 0.028) },
};

export const CANDLESTICK_DATA = {
  AAPL:  generateCandlestick(188.10, 30, 0.012),
  MSFT:  generateCandlestick(413.00, 30, 0.010),
  GOOGL: generateCandlestick(174.20, 30, 0.013),
  NVDA:  generateCandlestick(870.00, 30, 0.018),
  TSLA:  generateCandlestick(245.00, 30, 0.022),
  AMZN:  generateCandlestick(190.00, 30, 0.013),
};

export const TIME_LABELS = {
  "1D": timeLabels(26, "hour"),
  "1W": timeLabels(7,  "day"),
  "1M": timeLabels(30, "day"),
  "3M": timeLabels(90, "day"),
};

// ─── Watchlist ────────────────────────────────────────────────────────────────
export const WATCHLIST = [
  { ticker: "AAPL",  price: 189.30, change: +1.24, pct: +0.66, prevClose: 188.06 },
  { ticker: "MSFT",  price: 415.20, change: +3.80, pct: +0.92, prevClose: 411.40 },
  { ticker: "GOOGL", price: 175.80, change: -0.90, pct: -0.51, prevClose: 176.70 },
  { ticker: "NVDA",  price: 875.40, change: +12.60, pct: +1.46, prevClose: 862.80 },
  { ticker: "TSLA",  price: 248.50, change: -4.20, pct: -1.66, prevClose: 252.70 },
  { ticker: "AMZN",  price: 192.40, change: +2.10, pct: +1.10, prevClose: 190.30 },
  { ticker: "META",  price: 512.30, change: +5.40, pct: +1.06, prevClose: 506.90 },
  { ticker: "NFLX",  price: 628.90, change: -7.80, pct: -1.23, prevClose: 636.70 },
];

// ─── Sectors ──────────────────────────────────────────────────────────────────
export const SECTORS = [
  { name: "Technology",             change: +1.84, ytd: +12.4, mktCap: "14.2T" },
  { name: "Healthcare",             change: +0.62, ytd: +3.8,  mktCap: "6.1T"  },
  { name: "Consumer Discretionary", change: -0.45, ytd: +7.2,  mktCap: "4.9T"  },
  { name: "Financials",             change: +0.91, ytd: +8.6,  mktCap: "8.3T"  },
  { name: "Energy",                 change: -1.23, ytd: -2.1,  mktCap: "3.8T"  },
  { name: "Industrials",            change: +0.38, ytd: +5.7,  mktCap: "5.2T"  },
  { name: "Utilities",              change: -0.18, ytd: -1.4,  mktCap: "1.6T"  },
  { name: "Real Estate",            change: +0.55, ytd: +2.9,  mktCap: "1.2T"  },
];

// ─── News ─────────────────────────────────────────────────────────────────────
export const NEWS = [
  { id: 1, headline: "NVIDIA smashes Q1 estimates as AI chip demand surges 200% YoY", source: "Reuters",     time: "2m ago",  tag: "Bullish",  ticker: "NVDA",  impact: "high" },
  { id: 2, headline: "Apple Vision Pro 2 rumored for Q4 release — supply chain reports", source: "Bloomberg",  time: "18m ago", tag: "Bullish",  ticker: "AAPL",  impact: "medium" },
  { id: 3, headline: "Fed signals two more rate hikes possible before end of year",       source: "WSJ",        time: "45m ago", tag: "Bearish",  ticker: null,    impact: "high" },
  { id: 4, headline: "Tesla misses delivery targets by 8%, shares slide in pre-market",   source: "CNBC",       time: "1h ago",  tag: "Bearish",  ticker: "TSLA",  impact: "high" },
  { id: 5, headline: "Microsoft Azure cloud revenue grows 29% beating analyst estimates", source: "FT",         time: "2h ago",  tag: "Bullish",  ticker: "MSFT",  impact: "medium" },
  { id: 6, headline: "Alphabet announces $70B buyback program and first-ever dividend",   source: "MarketWatch",time: "3h ago",  tag: "Bullish",  ticker: "GOOGL", impact: "high" },
  { id: 7, headline: "Inflation data comes in line with expectations at 3.2% YoY",        source: "Reuters",    time: "4h ago",  tag: "Neutral",  ticker: null,    impact: "low" },
];

// ─── Portfolio ────────────────────────────────────────────────────────────────
export const PORTFOLIO = {
  totalValue:      148_240.60,
  dayPnl:          +1_842.30,
  dayPnlPct:       +1.26,
  openPositions:   12,
  totalReturn:     +34_240.60,
  totalReturnPct:  +30.04,
  cashBalance:     18_550.00,
  buyingPower:     37_100.00,
};

// ─── Portfolio allocation ─────────────────────────────────────────────────────
export const ALLOCATION = [
  { name: "Technology",  value: 62.4, color: "#60a5fa" },
  { name: "Consumer",    value: 14.8, color: "#f59e0b" },
  { name: "Healthcare",  value: 9.2,  color: "#34d399" },
  { name: "Financials",  value: 6.8,  color: "#a78bfa" },
  { name: "Cash",        value: 6.8,  color: "#6e7a94" },
];

// ─── Positions ────────────────────────────────────────────────────────────────
export const POSITIONS = [
  { ticker: "AAPL",  shares: 120, avgCost: 154.20, currentPrice: 189.30, pnl: +4212.00, pnlPct: +22.8 },
  { ticker: "NVDA",  shares: 45,  avgCost: 610.50, currentPrice: 875.40, pnl: +11921.00, pnlPct: +43.4 },
  { ticker: "MSFT",  shares: 60,  avgCost: 380.00, currentPrice: 415.20, pnl: +2112.00, pnlPct: +9.3 },
  { ticker: "TSLA",  shares: 80,  avgCost: 265.00, currentPrice: 248.50, pnl: -1320.00, pnlPct: -6.2 },
  { ticker: "AMZN",  shares: 95,  avgCost: 175.50, currentPrice: 192.40, pnl: +1605.00, pnlPct: +9.6 },
  { ticker: "GOOGL", shares: 70,  avgCost: 158.00, currentPrice: 175.80, pnl: +1246.00, pnlPct: +11.3 },
];

// ─── Volume ───────────────────────────────────────────────────────────────────
export const VOLUME_DATA = [
  4.2, 3.8, 5.1, 6.4, 4.9, 7.2, 8.8, 12.4, 10.1, 9.3,
  8.7, 11.2, 13.5, 15.1, 12.8, 10.4, 9.2, 8.1, 7.6, 6.9,
  8.3, 10.5, 9.8, 7.4, 6.1, 5.8,
];

// ─── Market indices ───────────────────────────────────────────────────────────
export const INDICES = [
  { name: "S&P 500",  value: 5248.49, change: +28.12, pct: +0.54 },
  { name: "NASDAQ",   value: 16384.47, change: +84.55, pct: +0.52 },
  { name: "DOW",      value: 39087.38, change: +125.08, pct: +0.32 },
  { name: "VIX",      value: 13.42,   change: -0.38,  pct: -2.75 },
];
