# Apex Markets — Advanced Stock Dashboard v2.0

A professional-grade trading dashboard built with React. Upgraded from the original single-layout dashboard into a fully modular, multi-page application.

## What's New in v2.0

### Architecture
- **Context API** (`DashboardContext`) — global state for active ticker, range, tab, news filter, and toast alerts
- **Custom Hooks** — `useMarketTime` (NYSE open/close logic), `useTickerSimulator` (live price simulation)
- **Utility modules** — `formatters.js` (currency/percent helpers), `chartConfig.js` (shared Chart.js defaults)
- **Separated pages** — `OverviewPage`, `PortfolioPage`, `ScreenerPage`
- **Single CSS file** with design tokens, no inline-style soup

### Features
- **Ticker Tape** — scrollable live index + stock strip with flash animations on price changes
- **Live Price Simulation** — watchlist prices update every 1.8s with realistic micro-movements
- **Market Status** — real NYSE open/pre-market/after-hours/closed detection with ET timezone
- **Multi-page Navigation** — Overview · Portfolio · Screener tabs
- **Portfolio Page** — full positions table with P&L, allocation breakdown, summary panel
- **Screener Page** — sortable/filterable stock screener with search
- **News Filters** — filter by Bullish / Bearish / Neutral sentiment
- **Impact Indicators** — colored dot on news items shows market impact level
- **Stock Detail Panel** — P/E, beta, 52-week range, market cap in chart sidebar
- **High-Volume Highlighting** — volume bars above average highlighted in blue
- **Toast Alert System** — dismissable notification toasts via context

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── AlertToasts.jsx
│   ├── MetricsRow.jsx
│   ├── NewsFeed.jsx
│   ├── PriceChart.jsx
│   ├── SectorPerformance.jsx
│   ├── TickerTape.jsx
│   ├── Topbar.jsx
│   ├── VolumeChart.jsx
│   └── Watchlist.jsx
├── context/
│   └── DashboardContext.js   # Global state
├── data/
│   └── mockData.js           # All mock data + generators
├── hooks/
│   ├── useMarketTime.js      # NYSE market hours
│   └── useTickerSimulator.js # Live price updates
├── pages/
│   ├── OverviewPage.jsx
│   ├── PortfolioPage.jsx
│   └── ScreenerPage.jsx
├── styles/
│   └── globals.css           # All styles + design tokens
├── utils/
│   ├── chartConfig.js        # Shared Chart.js config
│   └── formatters.js         # Number/currency helpers
├── App.jsx
└── index.js
```

## Getting Started

```bash
npm install
npm start
```
