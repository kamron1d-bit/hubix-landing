"use client";

import { motion } from "framer-motion";
import type { StepDescriptor } from "./Steps";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Props = {
  steps: ReadonlyArray<StepDescriptor>;
  activeIdx: number;
  onSelect: (idx: number) => void;
};

export function Sidebar({ steps, activeIdx, onSelect }: Props) {
  return (
    <aside className="flex h-full w-[244px] shrink-0 flex-col border-r border-ink-max/[0.06] bg-ink-max/[0.015]">
      <div className="flex items-center justify-between border-b border-ink-max/[0.06] px-4 py-3.5">
        <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-max/45">
          Сценарии
        </span>
        <span className="font-mono text-[10px] tnum text-ink-max/35">
          {String(activeIdx + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 p-2" aria-label="Сценарии демо">
        {steps.map((step, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={step.id}
              onClick={() => onSelect(i)}
              className={[
                "group relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-left",
                "transition-colors duration-150",
                isActive
                  ? "bg-ink-max/[0.04] text-ink-max"
                  : "text-ink-max/55 hover:bg-ink-max/[0.02] hover:text-ink-max/85",
              ].join(" ")}
              aria-current={isActive ? "step" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-rail"
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-brand-500"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
              <NodeIcon active={isActive} index={i} />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[13px] font-medium">
                  {step.label}
                </span>
                <span className="truncate text-[11px] text-ink-max/40">
                  {step.sub}
                </span>
              </div>
              {isActive && (
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500 animate-pulse-dot"
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-ink-max/[0.06] p-3">
        <div className="flex items-center justify-between rounded-[8px] bg-ink-max/[0.02] px-3 py-2">
          <span className="text-[11px] text-ink-max/45">Рабочее пространство</span>
          <span className="font-mono text-[10.5px] tnum text-ink-700">karimov.hubix.io</span>
        </div>
      </div>
    </aside>
  );
}

function NodeIcon({ active, index }: { active: boolean; index: number }) {
  // Three-dot constellation, echoing the Hubix mark — rotated per step
  const rotations = [0, 40, 80, 120, 160, 200];
  const r = rotations[index] ?? 0;
  return (
    <svg
      viewBox="0 0 16 16"
      className={[
        "h-4 w-4 shrink-0 transition-colors duration-200",
        active ? "text-brand-500" : "text-ink-max/40 group-hover:text-ink-max/60",
      ].join(" ")}
      style={{ transform: `rotate(${r}deg)` }}
      aria-hidden
    >
      <circle cx="3" cy="3" r="2" fill="currentColor" />
      <circle cx="12" cy="7" r="2" fill="currentColor" />
      <circle cx="4" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}
