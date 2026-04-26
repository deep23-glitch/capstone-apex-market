import React from "react";
import { POSITIONS, ALLOCATION, PORTFOLIO } from "../data/mockData";
import { fmt, fmtCurrency, fmtPct, fmtChange } from "../utils/formatters";

function AllocationPanel() {
  return (
    <div className="card" style={{ height: "fit-content" }}>
      <div className="card-title">Allocation</div>
      {ALLOCATION.map(a => (
        <div key={a.name} className="allocation-row" style={{ flexDirection: "column", gap: 2, marginBottom: 10 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className="alloc-dot" style={{ background: a.color }} />
            <span className="alloc-name">{a.name}</span>
            <span className="alloc-pct">{a.value}%</span>
          </div>
          <div className="alloc-bar-track">
            <div className="alloc-bar-fill" style={{ width: `${a.value}%`, background: a.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SummaryCard() {
  const p = PORTFOLIO;
  return (
    <div className="card" style={{ height: "fit-content" }}>
      <div className="card-title">Summary</div>
      {[
        ["Total Value",     fmtCurrency(p.totalValue)],
        ["Total Return",    `${fmtCurrency(p.totalReturn)} (${fmtPct(p.totalReturnPct)})`],
        ["Day P&L",         `${fmtChange(p.dayPnl)} (${fmtPct(p.dayPnlPct)})`],
        ["Cash Balance",    fmtCurrency(p.cashBalance)],
        ["Buying Power",    fmtCurrency(p.buyingPower)],
        ["Open Positions",  p.openPositions],
      ].map(([label, value]) => (
        <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
          <span style={{ fontSize: 11, color: "var(--text-2)" }}>{label}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-0)" }}>{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <div className="left-panel" style={{ gridColumn: "1 / -1" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 12 }}>
        {/* Positions table */}
        <div className="card">
          <div className="card-title">Positions</div>
          <table className="positions-table">
            <thead>
              <tr>
                <th>Ticker</th>
                <th>Shares</th>
                <th>Avg Cost</th>
                <th>Current</th>
                <th>Market Value</th>
                <th>P&amp;L</th>
                <th>P&amp;L %</th>
              </tr>
            </thead>
            <tbody>
              {POSITIONS.map(pos => {
                const mktVal = pos.shares * pos.currentPrice;
                const up = pos.pnl >= 0;
                return (
                  <tr key={pos.ticker}>
                    <td style={{ color: "var(--text-0)", fontWeight: 600 }}>{pos.ticker}</td>
                    <td>{pos.shares}</td>
                    <td>${fmt(pos.avgCost)}</td>
                    <td>${fmt(pos.currentPrice)}</td>
                    <td>${fmt(mktVal)}</td>
                    <td className={up ? "up" : "down"}>{up ? "+" : ""}{fmtCurrency(Math.abs(pos.pnl))}</td>
                    <td className={up ? "up" : "down"}>{fmtPct(pos.pnlPct)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <SummaryCard />
          <AllocationPanel />
        </div>
      </div>
    </div>
  );
}
