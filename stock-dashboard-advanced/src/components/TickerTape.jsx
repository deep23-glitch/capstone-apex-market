import React, { useRef, useEffect, useState } from "react";
import { useTickerSimulator } from "../hooks/useTickerSimulator";
import { useDashboard } from "../context/DashboardContext";
import { INDICES } from "../data/mockData";
import { fmt, fmtPct } from "../utils/formatters";

function TapeIndex({ idx }) {
  const up = idx.change >= 0;
  return (
    <div className="tape-item" style={{ borderRight: "1px solid var(--border)", cursor: "default", gap: 8 }}>
      <span style={{ fontSize: 10, color: "var(--text-2)", fontWeight: 600 }}>{idx.name}</span>
      <span className="tape-price" style={{ fontSize: 12 }}>{idx.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      <span className={`tape-pct ${up ? "up" : "down"}`}>{fmtPct(idx.pct)}</span>
    </div>
  );
}

export default function TickerTape() {
  const { watchlist } = useTickerSimulator(1800);
  const { activeTicker, setActiveTicker } = useDashboard();
  const prevPrices = useRef({});
  const [flashMap, setFlashMap] = useState({});

  useEffect(() => {
    const newFlash = {};
    watchlist.forEach(item => {
      const prev = prevPrices.current[item.ticker];
      if (prev !== undefined && prev !== item.price) {
        newFlash[item.ticker] = true;
      }
    });
    if (Object.keys(newFlash).length) {
      setFlashMap(newFlash);
      setTimeout(() => setFlashMap({}), 500);
    }
    prevPrices.current = Object.fromEntries(watchlist.map(i => [i.ticker, i.price]));
  }, [watchlist]);

  return (
    <div className="ticker-tape">
      <div className="tape-items">
        {INDICES.map(idx => <TapeIndex key={idx.name} idx={idx} />)}

        {watchlist.map(item => {
          const up = item.change >= 0;
          return (
            <div
              key={item.ticker}
              className={`tape-item ${flashMap[item.ticker] ? "tape-flash" : ""}`}
              onClick={() => setActiveTicker(item.ticker)}
            >
              <span className="tape-ticker">{item.ticker}</span>
              <span className="tape-price">${fmt(item.price)}</span>
              <span className={`tape-pct ${up ? "up" : "down"}`}>{fmtPct(item.pct)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
