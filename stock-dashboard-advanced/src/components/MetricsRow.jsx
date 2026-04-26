import React from "react";
import { PORTFOLIO } from "../data/mockData";
import { fmt, fmtCurrency, fmtPct } from "../utils/formatters";

const cards = (p) => [
  {
    label: "Portfolio Value",
    value: fmtCurrency(p.totalValue),
    sub: `${fmtCurrency(p.totalReturn)} (${fmtPct(p.totalReturnPct)}) all-time`,
    up: p.totalReturn >= 0,
    accent: p.totalReturn >= 0 ? "accent-green" : "accent-red",
  },
  {
    label: "Day's P&L",
    value: (p.dayPnl >= 0 ? "+" : "") + fmtCurrency(p.dayPnl),
    sub: fmtPct(p.dayPnlPct) + " today",
    up: p.dayPnl >= 0,
    accent: p.dayPnl >= 0 ? "accent-green" : "accent-red",
    valueClass: p.dayPnl >= 0 ? "up" : "down",
  },
  {
    label: "Open Positions",
    value: p.openPositions,
    sub: "Across 6 sectors",
    up: null,
  },
  {
    label: "Cash / Buying Power",
    value: fmtCurrency(p.cashBalance),
    sub: `${fmtCurrency(p.buyingPower)} buying power`,
    up: null,
    accent: "accent-blue",
  },
];

export default function MetricsRow() {
  const p = PORTFOLIO;
  return (
    <div className="metrics-grid">
      {cards(p).map((c) => (
        <div key={c.label} className={`metric-card ${c.accent || ""}`}>
          <div className="metric-label">{c.label}</div>
          <div className={`metric-value ${c.valueClass || ""}`}>{c.value}</div>
          <div className={`metric-sub ${c.up === true ? "up" : c.up === false ? "down" : ""}`}>
            {c.sub}
          </div>
        </div>
      ))}
    </div>
  );
}
