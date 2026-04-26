import React, { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useTickerSimulator } from "../hooks/useTickerSimulator";
import { useDashboard } from "../context/DashboardContext";
import { fmt, fmtPct } from "../utils/formatters";
import { STOCK_INFO } from "../data/mockData";

function SparkBars({ up, height = 24 }) {
  const heights = useRef(Array.from({ length: 14 }, () => Math.random() * 100));
  return (
    <div className="wl-sparkbar" style={{ height }}>
      {heights.current.map((h, i) => (
        <div
          key={i}
          className="wl-bar"
          style={{
            height: `${Math.max(h, 8)}%`,
            background: up ? "rgba(34,197,94,0.5)" : "rgba(239,68,68,0.5)",
            opacity: i === heights.current.length - 1 ? 1 : 0.55,
          }}
        />
      ))}
    </div>
  );
}

export default function Watchlist() {
  const { watchlist } = useTickerSimulator(1800);
  const { activeTicker, setActiveTicker } = useDashboard();
  const prevPrices = useRef({});
  const [flashMap, setFlashMap] = useState({});

  useEffect(() => {
    const newFlash = {};
    watchlist.forEach(item => {
      const prev = prevPrices.current[item.ticker];
      if (prev !== undefined && Math.abs(prev - item.price) > 0.001) {
        newFlash[item.ticker] = item.price > prev ? "up" : "down";
      }
    });
    if (Object.keys(newFlash).length) {
      setFlashMap(newFlash);
      setTimeout(() => setFlashMap({}), 600);
    }
    prevPrices.current = Object.fromEntries(watchlist.map(i => [i.ticker, i.price]));
  }, [watchlist]);

  return (
    <div className="watchlist-panel">
      <div className="section-header">
        <span className="section-title">Watchlist</span>
        <button className="section-action" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Plus size={12} /> Add
        </button>
      </div>

      {watchlist.map((item) => {
        const up = item.change >= 0;
        const info = STOCK_INFO[item.ticker];
        const isActive = item.ticker === activeTicker;
        const flash = flashMap[item.ticker];

        return (
          <div
            key={item.ticker}
            className={`watchlist-item ${isActive ? "active" : ""}`}
            onClick={() => setActiveTicker(item.ticker)}
            title={info?.name}
          >
            <span className="wl-ticker">{item.ticker}</span>
            <SparkBars up={up} />
            <div className={`wl-right ${flash ? "wl-change-flash" : ""}`}>
              <span
                className="wl-price"
                style={{ color: flash === "up" ? "var(--green)" : flash === "down" ? "var(--red)" : undefined }}
              >
                ${fmt(item.price)}
              </span>
              <span className={`wl-pct ${up ? "up" : "down"}`}>{fmtPct(item.pct)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
