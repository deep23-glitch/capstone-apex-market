import React from "react";
import { DashboardProvider, useDashboard } from "./context/DashboardContext";
import Topbar from "./components/Topbar";
import TickerTape from "./components/TickerTape";
import AlertToasts from "./components/AlertToasts";
import OverviewPage from "./pages/OverviewPage";
import PortfolioPage from "./pages/PortfolioPage";
import ScreenerPage from "./pages/ScreenerPage";

function DashboardContent() {
  const { activeTab } = useDashboard();

  return (
    <div className="app">
      <Topbar />
      <TickerTape />

      <div className="main-layout">
        {activeTab === "overview"   && <OverviewPage />}
        {activeTab === "portfolio"  && <PortfolioPage />}
        {activeTab === "screener"   && <ScreenerPage />}
      </div>

      <AlertToasts />
    </div>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
