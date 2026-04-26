import React from "react";
import { Bell, Settings, Search } from "lucide-react";
import { useMarketTime } from "../hooks/useMarketTime";
import { useDashboard } from "../context/DashboardContext";

const TABS = ["overview", "portfolio", "screener"];

export default function Topbar() {
  const { now, status, isOpen, isPreMarket, hoursToClose } = useMarketTime();
  const { activeTab, setActiveTab } = useDashboard();

  const badgeCls = isOpen ? "open" : isPreMarket ? "pre" : "closed";
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <span className="brand-dot" />
        APEX MARKETS
      </div>

      <nav className="topbar-nav">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <span className="topbar-time">{timeStr}</span>

        <div className={`market-badge ${badgeCls}`}>
          <span className="badge-dot" />
          NYSE {status}
          {hoursToClose && <span style={{ opacity: 0.6, marginLeft: 4 }}>· {hoursToClose}</span>}
        </div>

        <div className="topbar-actions">
          <button className="icon-btn"><Search size={14} /></button>
          <button className="icon-btn"><Bell size={14} /></button>
          <button className="icon-btn"><Settings size={14} /></button>
        </div>
      </div>
    </header>
  );
}
