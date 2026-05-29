"use client";

import { HubixMark } from "../HubixLogo";
import type { StepId } from "./Steps";

const BREADCRUMBS: Record<StepId, string[]> = {
  "create-client": ["Операции", "Клиенты", "Новый"],
  "generate-cid": ["Операции", "Клиенты", "Алишер Каримов"],
  "sell-product": ["Продажи", "Сделки", "Новая"],
  "installment-plan": ["Финансы", "Заказы", "№ORD-2841"],
  "hubi-rewards": ["Hubi", "Клиенты", "Алишер Каримов"],
  analytics: ["Аналитика", "Дашборд", "Онлайн"],
};

export function Chrome({ stepId }: { stepId: StepId }) {
  const crumbs = BREADCRUMBS[stepId];

  return (
    <div className="flex h-12 items-center justify-between border-b border-ink-max/[0.06] bg-canvas px-4">
      <div className="flex items-center gap-3">
        <HubixMark className="h-4 w-4 text-ink-max" />
        <div className="hidden items-center gap-1.5 sm:flex">
          {crumbs.map((crumb, i) => (
            <div key={`${crumb}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && (
                <span className="text-ink-max/30" aria-hidden>
                  /
                </span>
              )}
              <span
                className={
                  i === crumbs.length - 1
                    ? "text-[12.5px] font-medium text-ink-max"
                    : "text-[12.5px] text-ink-max/55"
                }
              >
                {crumb}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-[8px] border border-ink-max/[0.08] bg-ink-max/[0.02] px-2.5 py-1 sm:flex">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3 w-3 text-ink-max/40"
            aria-hidden
          >
            <circle
              cx="7"
              cy="7"
              r="4.5"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M11 11l3 3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[11.5px] text-ink-max/40">Поиск</span>
          <kbd className="ml-3 rounded-[4px] border border-ink-max/[0.08] bg-canvas px-1.5 py-[1px] font-mono text-[9.5px] text-ink-max/40">
            ⌘K
          </kbd>
        </div>
        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-ink-700 to-ink-900 ring-1 ring-ink-max/[0.06]" />
      </div>
    </div>
  );
}
