// Shared Chart.js defaults for the dashboard
export const CHART_DEFAULTS = {
  tooltipStyle: {
    backgroundColor: "#1a1f2e",
    titleColor: "#8892a4",
    bodyColor: "#e8ecf5",
    borderColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    padding: 12,
    cornerRadius: 8,
    displayColors: false,
  },
  gridColor: "rgba(255,255,255,0.04)",
  tickColor: "#4a5568",
};

export function buildLineDataset(prices, isUp) {
  const color = isUp ? "#22c55e" : "#ef4444";
  return {
    data: prices,
    borderColor: color,
    borderWidth: 2,
    fill: true,
    backgroundColor: (ctx) => {
      const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
      g.addColorStop(0, isUp ? "rgba(34,197,94,0.20)" : "rgba(239,68,68,0.20)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      return g;
    },
    tension: 0.35,
    pointRadius: 0,
    pointHoverRadius: 5,
    pointHoverBackgroundColor: color,
    pointHoverBorderColor: "#fff",
    pointHoverBorderWidth: 2,
  };
}

export function buildLineOptions({ onHover } = {}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    animation: { duration: 400 },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...CHART_DEFAULTS.tooltipStyle,
        callbacks: { label: (ctx) => ` $${ctx.raw.toFixed(2)}` },
      },
    },
    scales: {
      x: {
        grid: { color: CHART_DEFAULTS.gridColor, drawBorder: false },
        ticks: { color: CHART_DEFAULTS.tickColor, font: { size: 10 }, maxTicksLimit: 8, maxRotation: 0 },
      },
      y: {
        position: "right",
        grid: { color: CHART_DEFAULTS.gridColor, drawBorder: false },
        ticks: {
          color: CHART_DEFAULTS.tickColor,
          font: { size: 10, family: "'JetBrains Mono', monospace" },
          callback: (v) => "$" + v.toFixed(0),
        },
      },
    },
    onHover,
  };
}
