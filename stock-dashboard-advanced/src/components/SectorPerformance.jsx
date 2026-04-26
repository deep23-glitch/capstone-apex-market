import React from "react";
import { SECTORS } from "../data/mockData";

export default function SectorPerformance() {
  const maxAbs = Math.max(...SECTORS.map(s => Math.abs(s.change)));

  return (
    <div>
      <div className="section-header">
        <span className="section-title">Sector Performance</span>
        <span className="section-action" style={{ fontSize: 9, color: "var(--text-3)" }}>Today</span>
      </div>
      <div className="sector-panel">
        {SECTORS.map(s => {
          const up = s.change >= 0;
          const pct = (Math.abs(s.change) / maxAbs) * 100;
          return (
            <div className="sector-item" key={s.name}>
              <div className="sector-row">
                <span className="sector-name">{s.name}</span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 9, color: "var(--text-3)" }}>
                    YTD {s.ytd > 0 ? "+" : ""}{s.ytd}%
                  </span>
                  <span className={`sector-pct ${up ? "up" : "down"}`}>
                    {up ? "+" : ""}{s.change.toFixed(2)}%
                  </span>
                </div>
              </div>
              <div className="sector-track">
                <div
                  className="sector-fill"
                  style={{ width: `${pct}%`, background: up ? "var(--green)" : "var(--red)" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
