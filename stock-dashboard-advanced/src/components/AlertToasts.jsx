import React from "react";
import { useDashboard } from "../context/DashboardContext";

const ICON = { success: "✓", warning: "⚠", info: "ℹ", error: "✕" };

export default function AlertToasts() {
  const { alerts, dismissAlert } = useDashboard();
  if (!alerts.length) return null;

  return (
    <div className="alerts-container">
      {alerts.map(alert => (
        <div key={alert.id} className="alert-toast">
          <span className="alert-icon">{ICON[alert.type] ?? "ℹ"}</span>
          <div className="alert-body">
            <div className="alert-title">{alert.title}</div>
            {alert.message && <div className="alert-msg">{alert.message}</div>}
          </div>
          <button className="alert-close" onClick={() => dismissAlert(alert.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
