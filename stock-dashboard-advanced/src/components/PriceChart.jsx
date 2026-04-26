import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
} from "chart.js";
import { BarChart2, TrendingUp } from "lucide-react";
import { PRICE_DATA, TIME_LABELS, STOCK_INFO, TICKERS } from "../data/mockData";
import { useDashboard } from "../context/DashboardContext";
import { buildLineDataset, buildLineOptions } from "../utils/chartConfig";
import { fmt, fmtPct } from "../utils/formatters";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const RANGES = ["1D", "1W", "1M", "3M"];

export default function PriceChart() {
  const { activeTicker, setActiveTicker, activeRange, setActiveRange } = useDashboard();
  const [hoverPrice, setHoverPrice] = useState(null);

  const prices = PRICE_DATA[activeTicker][activeRange];
  const labels = TIME_LABELS[activeRange];
  const info   = STOCK_INFO[activeTicker];
  const last   = hoverPrice ?? prices[prices.length - 1];
  const first  = prices[0];
  const change   = last - first;
  const changePct = (change / first) * 100;
  const isUp   = change >= 0;

  const open  = prices[0].toFixed(2);
  const close = prices[prices.length - 1].toFixed(2);
  const high  = Math.max(...prices).toFixed(2);
  const low   = Math.min(...prices).toFixed(2);

  const data = {
    labels: labels.slice(0, prices.length),
    datasets: [{ ...buildLineDataset(prices, isUp) }],
  };

  const options = buildLineOptions({
    onHover: (_, elements) => {
      if (elements.length > 0) {
        const idx = elements[0].index;
        setHoverPrice(prices[idx]);
      } else {
        setHoverPrice(null);
      }
    },
  });

  return (
    <div className="card">
      {/* Controls */}
      <div className="chart-controls">
        <div className="ticker-tabs">
          {TICKERS.map(t => (
            <button
              key={t}
              className={`ticker-tab ${t === activeTicker ? "active" : ""}`}
              style={t === activeTicker ? { borderColor: info.color, boxShadow: `0 0 0 1px ${info.color}30` } : {}}
              onClick={() => setActiveTicker(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="tab-right">
          <div className="range-tabs">
            {RANGES.map(r => (
              <button
                key={r}
                className={`range-tab ${r === activeRange ? "active" : ""}`}
                onClick={() => setActiveRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price header */}
      <div className="chart-header">
        <div className="chart-price-block">
          <span className="stock-name">{info.name} · {info.exchange}</span>
          <span className="chart-price">${fmt(last)}</span>
          <span className={`chart-change ${isUp ? "up" : "down"}`}>
            <TrendingUp size={12} />
            {isUp ? "+" : ""}{fmt(change)} ({fmtPct(changePct)})
          </span>
        </div>
        <div className="chart-stats">
          <div className="stat-row">
            <span className="stat-label">P/E</span>
            <span className="stat-val">{info.pe}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Mkt Cap</span>
            <span className="stat-val">{info.mktCap}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">β</span>
            <span className="stat-val">{info.beta}</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ position: "relative", height: 240 }}>
        <Line data={data} options={options} />
      </div>

      {/* OHLC */}
      <div className="ohlc-row">
        {[["Open", open], ["High", high], ["Low", low], ["Close", close]].map(([k, v]) => (
          <div className="ohlc-item" key={k}>
            <span className="ohlc-label">{k}</span>
            <span className="ohlc-value">${v}</span>
          </div>
        ))}
        <div className="ohlc-item">
          <span className="ohlc-label">Avg Vol</span>
          <span className="ohlc-value">{info.avgVol}</span>
        </div>
        <div className="ohlc-item">
          <span className="ohlc-label">52W Range</span>
          <span className="ohlc-value" style={{ fontSize: 10 }}>${info.week52Low}–${info.week52High}</span>
        </div>
      </div>
    </div>
  );
}
