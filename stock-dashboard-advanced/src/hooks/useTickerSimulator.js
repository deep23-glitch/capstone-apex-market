import { useState, useEffect, useRef } from "react";
import { WATCHLIST, INDICES } from "../data/mockData";

function jitter(val, bps = 0.0015) {
  return parseFloat((val * (1 + (Math.random() - 0.5) * bps)).toFixed(2));
}

export function useTickerSimulator(intervalMs = 2000) {
  const [watchlist, setWatchlist] = useState(WATCHLIST);
  const [indices, setIndices] = useState(INDICES);
  const ref = useRef({ watchlist: WATCHLIST, indices: INDICES });

  useEffect(() => {
    const id = setInterval(() => {
      const newWl = ref.current.watchlist.map(item => {
        const price = jitter(item.price, 0.002);
        const change = parseFloat((price - (item.price - item.change + item.change)).toFixed(2));
        const pct = parseFloat(((price / (item.price - item.change) - 1) * 100).toFixed(2));
        return { ...item, price, change, pct };
      });
      const newIdx = ref.current.indices.map(idx => ({
        ...idx,
        value: jitter(idx.value, 0.001),
        change: jitter(idx.change, 0.005),
      }));
      ref.current = { watchlist: newWl, indices: newIdx };
      setWatchlist([...newWl]);
      setIndices([...newIdx]);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return { watchlist, indices };
}
