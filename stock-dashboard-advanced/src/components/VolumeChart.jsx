import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip,
} from "chart.js";
import { VOLUME_DATA, TIME_LABELS } from "../data/mockData";
import { useDashboard } from "../context/DashboardContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function VolumeChart() {
  const { activeTicker } = useDashboard();
  const labels = TIME_LABELS["1D"];
  const avg = VOLUME_DATA.reduce((a, b) => a + b, 0) / VOLUME_DATA.length;

  const data = {
    labels: labels.slice(0, VOLUME_DATA.length),
    datasets: [{
      label: "Volume (M)",
      data: VOLUME_DATA,
      backgroundColor: VOLUME_DATA.map(v =>
        v > avg * 1.2
          ? "rgba(59,130,246,0.75)"
          : "rgba(59,130,246,0.30)"
      ),
      borderRadius: 2,
      borderSkipped: false,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1a1f2e",
        titleColor: "#8892a4",
        bodyColor: "#e8ecf5",
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (ctx) => ` ${ctx.raw.toFixed(1)}M shares` },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#4a5568", font: { size: 9 }, maxTicksLimit: 6, maxRotation: 0 },
      },
      y: {
        position: "right",
        grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
        ticks: {
          color: "#4a5568",
          font: { size: 9, family: "'JetBrains Mono', monospace" },
          callback: (v) => v + "M",
        },
      },
    },
  };

  return (
    <div className="card volume-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span className="card-title" style={{ margin: 0 }}>Intraday Volume — {activeTicker}</span>
        <span style={{ fontSize: 10, color: "var(--text-2)" }}>
          Avg {avg.toFixed(1)}M · <span style={{ color: "var(--blue)" }}>High volume highlighted</span>
        </span>
      </div>
      <div style={{ position: "relative", height: 100 }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
