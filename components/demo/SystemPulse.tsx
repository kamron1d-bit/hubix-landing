"use client";

import { useEffect, useState } from "react";

export function SystemPulse() {
  const [events, setEvents] = useState(1284);
  const [latency, setLatency] = useState(41);

  useEffect(() => {
    const id = setInterval(() => {
      setEvents((e) =>
        Math.max(900, Math.min(1800, e + Math.round((Math.random() - 0.45) * 40)))
      );
      setLatency((l) =>
        Math.max(28, Math.min(72, l + Math.round((Math.random() - 0.5) * 4)))
      );
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="pointer-events-none absolute bottom-3 right-3 hidden select-none rounded-[10px] border border-ink-max/[0.06] bg-canvas/85 px-3 py-2 backdrop-blur-md sm:block"
      aria-hidden
    >
      <div className="mb-1 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
        <span className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-ink-max/50">
          System pulse
        </span>
      </div>
      <div className="grid grid-cols-[auto_auto] gap-x-3 gap-y-0.5 font-mono text-[10.5px] tnum">
        <span className="text-ink-max/45">events/sec</span>
        <span className="text-right text-ink-max">
          {events.toLocaleString()}
        </span>
        <span className="text-ink-max/45">p95 latency</span>
        <span className="text-right text-ink-max">{latency} ms</span>
        <span className="text-ink-max/45">nodes</span>
        <span className="text-right text-brand-500">3 / 3 healthy</span>
      </div>
    </div>
  );
}
