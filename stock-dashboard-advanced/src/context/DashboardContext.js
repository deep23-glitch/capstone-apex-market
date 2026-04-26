import React, { createContext, useContext, useState, useCallback } from "react";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [activeTicker, setActiveTicker] = useState("AAPL");
  const [activeRange, setActiveRange] = useState("1D");
  const [activeTab, setActiveTab] = useState("overview"); // overview | portfolio | screener
  const [chartMode, setChartMode] = useState("line"); // line | candle
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [newsFilter, setNewsFilter] = useState("All"); // All | Bullish | Bearish | Neutral
  const [alerts, setAlerts] = useState([]);

  const addAlert = useCallback((alert) => {
    const id = Date.now();
    setAlerts(prev => [{ ...alert, id, time: new Date() }, ...prev].slice(0, 10));
    setTimeout(() => setAlerts(prev => prev.filter(a => a.id !== id)), 5000);
  }, []);

  const dismissAlert = useCallback((id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  return (
    <DashboardContext.Provider value={{
      activeTicker, setActiveTicker,
      activeRange, setActiveRange,
      activeTab, setActiveTab,
      chartMode, setChartMode,
      sidebarCollapsed, setSidebarCollapsed,
      newsFilter, setNewsFilter,
      alerts, addAlert, dismissAlert,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used inside DashboardProvider");
  return ctx;
}
