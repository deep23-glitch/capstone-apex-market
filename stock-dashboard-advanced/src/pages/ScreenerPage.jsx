import React, { useState, useMemo } from "react";
import { WATCHLIST, STOCK_INFO, SECTORS } from "../data/mockData";
import { fmt, fmtPct } from "../utils/formatters";
import { Search, ArrowUpDown } from "lucide-react";

const SCREENER_DATA = [
  ...WATCHLIST,
  { ticker: "JPM",  price: 198.40, change: +2.10, pct: +1.07 },
  { ticker: "V",    price: 275.80, change: +1.60, pct: +0.58 },
  { ticker: "JNJ",  price: 152.30, change: -0.90, pct: -0.59 },
  { ticker: "WMT",  price: 60.40,  change: +0.30, pct: +0.50 },
  { ticker: "XOM",  price: 112.60, change: -1.80, pct: -1.57 },
].map(s => ({
  ...s,
  mktCap: STOCK_INFO[s.ticker]?.mktCap ?? "N/A",
  sector: STOCK_INFO[s.ticker]?.sector ?? "Financials",
  pe: STOCK_INFO[s.ticker]?.pe ?? (Math.random() * 30 + 10).toFixed(1),
  beta: STOCK_INFO[s.ticker]?.beta ?? (Math.random() * 1.5 + 0.5).toFixed(2),
}));

export default function ScreenerPage() {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("ticker");
  const [sortDir, setSortDir] = useState("asc");
  const [sectorFilter, setSectorFilter] = useState("All");

  const sectors = ["All", ...new Set(SCREENER_DATA.map(s => s.sector))];

  const sorted = useMemo(() => {
    let data = SCREENER_DATA.filter(s =>
      (sectorFilter === "All" || s.sector === sectorFilter) &&
      (s.ticker.toLowerCase().includes(query.toLowerCase()) || (STOCK_INFO[s.ticker]?.name ?? "").toLowerCase().includes(query.toLowerCase()))
    );
    data.sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (typeof av === "string") av = av.toLowerCase(), bv = bv.toLowerCase();
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return data;
  }, [query, sortKey, sortDir, sectorFilter]);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const Th = ({ col, label }) => (
    <th style={{ cursor: "pointer", userSelect: "none" }} onClick={() => handleSort(col)}>
      <span style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: col === "ticker" ? "flex-start" : "flex-end" }}>
        {label}
        {sortKey === col && <ArrowUpDown size={9} style={{ opacity: 0.6 }} />}
      </span>
    </th>
  );

  return (
    <div className="left-panel" style={{ gridColumn: "1 / -1" }}>
      <div className="card">
        <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "0 0 200px" }}>
            <Search size={12} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-2)" }} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search ticker or name…"
              style={{
                width: "100%", padding: "7px 10px 7px 28px",
                background: "var(--bg-3)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)", color: "var(--text-0)",
                fontSize: 12, fontFamily: "var(--font-body)", outline: "none",
              }}
            />
          </div>

          {/* Sector filter */}
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {sectors.map(s => (
              <button
                key={s}
                className={`news-filter-btn ${sectorFilter === s ? "active" : ""}`}
                onClick={() => setSectorFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--text-2)" }}>{sorted.length} results</span>
        </div>

        <table className="positions-table" style={{ width: "100%" }}>
          <thead>
            <tr>
              <Th col="ticker"  label="Ticker" />
              <Th col="sector"  label="Sector" />
              <Th col="price"   label="Price" />
              <Th col="change"  label="Change" />
              <Th col="pct"     label="% Chg" />
              <Th col="mktCap"  label="Mkt Cap" />
              <Th col="pe"      label="P/E" />
              <Th col="beta"    label="Beta" />
            </tr>
          </thead>
          <tbody>
            {sorted.map(s => {
              const up = s.change >= 0;
              const name = STOCK_INFO[s.ticker]?.name ?? s.ticker;
              return (
                <tr key={s.ticker}>
                  <td>
                    <span style={{ color: "var(--text-0)", fontWeight: 600 }}>{s.ticker}</span>
                    <span style={{ display: "block", fontSize: 10, color: "var(--text-2)", fontFamily: "var(--font-body)" }}>{name}</span>
                  </td>
                  <td style={{ textAlign: "right", fontFamily: "var(--font-body)", fontSize: 11 }}>{s.sector}</td>
                  <td>${fmt(s.price)}</td>
                  <td className={up ? "up" : "down"}>{up ? "+" : ""}{fmt(s.change)}</td>
                  <td className={up ? "up" : "down"}>{fmtPct(s.pct)}</td>
                  <td>{s.mktCap}</td>
                  <td>{s.pe}</td>
                  <td>{s.beta}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
