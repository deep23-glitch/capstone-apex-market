import React from "react";
import { ExternalLink } from "lucide-react";
import { NEWS } from "../data/mockData";
import { useDashboard } from "../context/DashboardContext";

const FILTERS = ["All", "Bullish", "Bearish", "Neutral"];

export default function NewsFeed() {
  const { newsFilter, setNewsFilter } = useDashboard();

  const filtered = newsFilter === "All"
    ? NEWS
    : NEWS.filter(n => n.tag === newsFilter);

  return (
    <div>
      <div className="section-header">
        <span className="section-title">Market News</span>
        <ExternalLink size={11} style={{ color: "var(--text-3)", cursor: "pointer" }} />
      </div>

      <div className="news-panel">
        <div className="news-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`news-filter-btn ${newsFilter === f ? "active" : ""}`}
              onClick={() => setNewsFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.map(item => (
          <div className="news-item" key={item.id}>
            <div className="news-meta">
              <span className={`news-tag ${item.tag.toLowerCase()}`}>{item.tag}</span>
              {item.ticker && <span className="news-ticker-badge">{item.ticker}</span>}
              <span className="news-source">{item.source}</span>
              <span className="news-time" style={{ marginLeft: "auto" }}>{item.time}</span>
              <span className={`news-impact ${item.impact}`} title={`${item.impact} impact`} />
            </div>
            <p className="news-headline">{item.headline}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
