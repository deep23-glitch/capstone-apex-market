import { useState, useEffect } from "react";

export function useMarketTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // NYSE is open Mon–Fri 09:30–16:00 ET
  const et = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric", minute: "numeric", hour12: false,
    weekday: "short",
  }).formatToParts(now);

  const weekday = et.find(p => p.type === "weekday")?.value;
  const hour    = parseInt(et.find(p => p.type === "hour")?.value ?? "0");
  const minute  = parseInt(et.find(p => p.type === "minute")?.value ?? "0");
  const totalMin = hour * 60 + minute;

  const isWeekday = !["Sat", "Sun"].includes(weekday);
  const isOpen = isWeekday && totalMin >= 9 * 60 + 30 && totalMin < 16 * 60;
  const isPreMarket = isWeekday && totalMin >= 4 * 60 && totalMin < 9 * 60 + 30;
  const isAfterHours = isWeekday && totalMin >= 16 * 60 && totalMin < 20 * 60;

  const closeMin = 16 * 60;
  const minsToClose = isOpen ? closeMin - totalMin : null;
  const hoursToClose = minsToClose !== null
    ? `${Math.floor(minsToClose / 60)}h ${minsToClose % 60}m`
    : null;

  const status = isOpen ? "OPEN" : isPreMarket ? "PRE-MARKET" : isAfterHours ? "AFTER-HOURS" : "CLOSED";

  return { now, isOpen, isPreMarket, isAfterHours, status, hoursToClose };
}
