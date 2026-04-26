import React from "react";
import MetricsRow from "../components/MetricsRow";
import PriceChart from "../components/PriceChart";
import VolumeChart from "../components/VolumeChart";
import Watchlist from "../components/Watchlist";
import SectorPerformance from "../components/SectorPerformance";
import NewsFeed from "../components/NewsFeed";

export default function OverviewPage() {
  return (
    <>
      {/* Left panel */}
      <div className="left-panel">
        <MetricsRow />
        <PriceChart />
        <VolumeChart />
      </div>

      {/* Right panel */}
      <div className="right-panel">
        <Watchlist />
        <div className="divider" />
        <SectorPerformance />
        <div className="divider" />
        <NewsFeed />
      </div>
    </>
  );
}
