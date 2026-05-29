"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HubixMark } from "./HubixLogo";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ----------------------------- model ----------------------------- */

type SectionId =
  | "clients"
  | "sales"
  | "installments"
  | "finance"
  | "hubi"
  | "analytics";

type SceneId =
  | "create-client"
  | "generate-cid"
  | "sell-iphone"
  | "installment"
  | "schedule"
  | "hubi"
  | "analytics";

type Scene = {
  id: SceneId;
  section: SectionId;
  eyebrow: string;
  durationMs: number;
};

const SECTIONS: ReadonlyArray<{ id: SectionId; label: string }> = [
  { id: "clients", label: "Клиенты" },
  { id: "sales", label: "Продажи" },
  { id: "installments", label: "Рассрочки" },
  { id: "finance", label: "Финансы" },
  { id: "hubi", label: "Hubi" },
  { id: "analytics", label: "Аналитика" },
];

const SCENES: ReadonlyArray<Scene> = [
  { id: "create-client", section: "clients", eyebrow: "Создание клиента", durationMs: 1900 },
  { id: "generate-cid", section: "clients", eyebrow: "Идентификация · CID", durationMs: 1800 },
  { id: "sell-iphone", section: "sales", eyebrow: "Продажа iPhone", durationMs: 1900 },
  { id: "installment", section: "installments", eyebrow: "Оформление рассрочки", durationMs: 1900 },
  { id: "schedule", section: "finance", eyebrow: "График платежей", durationMs: 2100 },
  { id: "hubi", section: "hubi", eyebrow: "Начисление Hubi", durationMs: 1900 },
  { id: "analytics", section: "analytics", eyebrow: "Аналитика бизнеса", durationMs: 2100 },
];

const SECTION_TITLES: Record<SectionId, string> = {
  clients: "Клиенты",
  sales: "Продажи",
  installments: "Рассрочки",
  finance: "Финансы",
  hubi: "Hubi",
  analytics: "Аналитика",
};

/* --------------------------- helpers ----------------------------- */

function fmtRu(n: number): string {
  // Stable formatter — uses non-breaking spaces to avoid SSR/CSR drift
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* ============================= MAIN ============================== */

export function HeroStack() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = SCENES[sceneIdx];

  useEffect(() => {
    const id = setTimeout(() => {
      setSceneIdx((i) => (i + 1) % SCENES.length);
    }, scene.durationMs);
    return () => clearTimeout(id);
  }, [sceneIdx, scene.durationMs]);

  return (
    <div className="relative w-full">
      <motion.div
        className="relative mx-auto h-[560px] w-full max-w-[480px]"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Soft emerald spotlight behind the pane */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-12 -z-10 mx-auto h-[420px] w-[360px] rounded-full bg-brand-500/[0.12] blur-3xl"
        />

        {/* Floating event chips */}
        <HeroChips sceneId={scene.id} />

        {/* The product pane */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
          className="relative h-full overflow-hidden rounded-[20px] border border-paper/[0.08] bg-gradient-to-b from-ink-900 to-ink-max/95 shadow-[0_1px_0_0_rgba(245,245,237,0.06)_inset,0_40px_100px_-24px_rgba(2,22,24,0.9)] backdrop-blur-[2px]"
          aria-hidden
        >
          <PaneChrome sectionId={scene.section} />

          <div className="flex h-[calc(100%-44px-32px)]">
            <PaneSidebar activeId={scene.section} />
            <PaneCanvas scene={scene} />
          </div>

          <PaneStatus sceneIdx={sceneIdx} totalScenes={SCENES.length} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* --------------------------- chrome ------------------------------ */

function PaneChrome({ sectionId }: { sectionId: SectionId }) {
  return (
    <div className="flex h-11 items-center justify-between border-b border-paper/[0.06] px-3.5">
      <div className="flex items-center gap-2">
        <HubixMark className="h-3.5 w-3.5 text-paper" />
        <span className="text-[11.5px] font-medium tracking-[-0.005em] text-paper">
          hubix
        </span>
        <span className="text-paper/25" aria-hidden>
          /
        </span>
        <motion.span
          key={sectionId}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="text-[11.5px] text-paper/65"
        >
          {SECTION_TITLES[sectionId]}
        </motion.span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] tnum text-paper/50">
          онлайн
        </span>
      </div>
    </div>
  );
}

/* --------------------------- sidebar ----------------------------- */

function PaneSidebar({ activeId }: { activeId: SectionId }) {
  return (
    <aside className="flex w-[136px] shrink-0 flex-col gap-0.5 border-r border-paper/[0.06] bg-paper/[0.012] p-2">
      <div className="px-2 pb-2 pt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-paper/35">
        Разделы
      </div>
      {SECTIONS.map((section) => {
        const isActive = section.id === activeId;
        return (
          <div
            key={section.id}
            className={[
              "relative flex items-center gap-2.5 rounded-[8px] px-2 py-1.5 transition-colors duration-200",
              isActive ? "bg-paper/[0.04]" : "",
            ].join(" ")}
          >
            {isActive && (
              <motion.span
                layoutId="hero-active-rail"
                className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-brand-500"
                transition={{ duration: 0.4, ease: EASE }}
              />
            )}
            <SectionIcon id={section.id} active={isActive} />
            <span
              className={[
                "truncate text-[11.5px] font-medium transition-colors duration-200",
                isActive ? "text-paper" : "text-paper/45",
              ].join(" ")}
            >
              {section.label}
            </span>
          </div>
        );
      })}
    </aside>
  );
}

function SectionIcon({ id, active }: { id: SectionId; active: boolean }) {
  const cls = [
    "h-3.5 w-3.5 shrink-0 transition-colors duration-200",
    active ? "text-brand-500" : "text-paper/35",
  ].join(" ");
  switch (id) {
    case "clients":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <circle cx="8" cy="5.5" r="2.4" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M3.5 13c.6-2.4 2.4-3.6 4.5-3.6S12 10.6 12.5 13"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sales":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <path
            d="M3 4h2l1.5 7h6L14 6H6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="13" r="1" fill="currentColor" />
          <circle cx="12" cy="13" r="1" fill="currentColor" />
        </svg>
      );
    case "installments":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <rect x="2.5" y="3.5" width="11" height="10" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
          <path d="M2.5 7h11" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5.5 2.5v2M10.5 2.5v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "finance":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <path d="M2.5 13h11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="4" y="8" width="2" height="4" rx="0.5" fill="currentColor" />
          <rect x="7.5" y="5" width="2" height="7" rx="0.5" fill="currentColor" />
          <rect x="11" y="9" width="2" height="3" rx="0.5" fill="currentColor" />
        </svg>
      );
    case "hubi":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <path
            d="M8 2.5L9.6 6.4 13.5 7l-2.8 2.6.8 3.8L8 11.6l-3.5 1.8.8-3.8L2.5 7l3.9-.6L8 2.5z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "analytics":
      return (
        <svg viewBox="0 0 16 16" className={cls} fill="none" aria-hidden>
          <path
            d="M2.5 11l3-3 2.5 2 5-5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 5h3v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/* --------------------------- canvas ------------------------------ */

function PaneCanvas({ scene }: { scene: Scene }) {
  return (
    <div className="relative flex-1 overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-brand-500">
          {scene.eyebrow}
        </span>
        <span className="font-mono text-[9.5px] tnum text-paper/30">
          live
        </span>
      </div>

      <div className="relative h-[calc(100%-28px)] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="h-full px-4 py-3"
          >
            {renderScene(scene.id)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------------------------- status ------------------------------ */

function PaneStatus({
  sceneIdx,
  totalScenes,
}: {
  sceneIdx: number;
  totalScenes: number;
}) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-8 items-center justify-between border-t border-paper/[0.06] bg-paper/[0.012] px-3.5">
      <span className="font-mono text-[9.5px] tnum text-paper/35">
        karimov.hubix.io
      </span>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-[3px]">
          {Array.from({ length: totalScenes }).map((_, i) => (
            <span
              key={i}
              className={[
                "h-[3px] rounded-full transition-all duration-300",
                i === sceneIdx
                  ? "w-3 bg-brand-500"
                  : "w-1 bg-paper/15",
              ].join(" ")}
            />
          ))}
        </div>
        <span className="font-mono text-[9.5px] tnum text-paper/45">
          {String(sceneIdx + 1).padStart(2, "0")}/
          {String(totalScenes).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* ========================== SCENES ============================== */

function renderScene(id: SceneId) {
  switch (id) {
    case "create-client":
      return <SceneCreateClient />;
    case "generate-cid":
      return <SceneGenerateCID />;
    case "sell-iphone":
      return <SceneSellIPhone />;
    case "installment":
      return <SceneInstallment />;
    case "schedule":
      return <SceneSchedule />;
    case "hubi":
      return <SceneHubi />;
    case "analytics":
      return <SceneAnalytics />;
  }
}

function FieldRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-baseline justify-between rounded-[8px] border border-paper/[0.06] bg-paper/[0.02] px-3 py-2",
        highlight ? "border-brand-500/30 bg-brand-500/[0.05]" : "",
      ].join(" ")}
    >
      <span className="text-[10px] uppercase tracking-[0.12em] text-paper/40">
        {label}
      </span>
      <span className="font-mono text-[11.5px] tnum text-paper">{value}</span>
    </div>
  );
}

/* Scene 1 — Создание клиента */
function SceneCreateClient() {
  return (
    <div className="flex h-full flex-col gap-2">
      <FieldRow label="Имя" value="Алишер Каримов" />
      <FieldRow label="Телефон" value="+998 90 123-45-67" />
      <FieldRow label="Регион" value="Ташкент" />
      <div className="mt-auto flex items-center justify-between rounded-[8px] bg-brand-500 px-3 py-2 text-paper">
        <span className="text-[11px] font-medium">Сохранить клиента</span>
        <span aria-hidden>→</span>
      </div>
    </div>
  );
}

/* Scene 2 — CID */
const CID_FINAL = "HBX-AK-7421-9X";
const SCRAMBLE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function SceneGenerateCID() {
  const [cid, setCid] = useState("HBX-XX-XXXX-XX");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame = 0;
    const total = 22;
    const id = setInterval(() => {
      frame++;
      if (frame >= total) {
        clearInterval(id);
        setCid(CID_FINAL);
        setDone(true);
        return;
      }
      const locked = Math.floor((frame / total) * CID_FINAL.length);
      let next = "";
      for (let i = 0; i < CID_FINAL.length; i++) {
        const ch = CID_FINAL[i];
        if (i < locked || ch === "-") {
          next += ch;
        } else {
          next += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        }
      }
      setCid(next);
    }, 55);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-2 text-[9.5px] uppercase tracking-[0.16em] text-paper/40">
          Идентификатор клиента
        </div>
        <div className="font-mono text-[22px] font-medium tracking-[0.06em] tnum text-paper">
          {cid}
        </div>
        <div
          className={[
            "mt-3 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-300",
            done
              ? "bg-brand-500/10 text-brand-500"
              : "bg-paper/[0.04] text-paper/40",
          ].join(" ")}
        >
          <span className="h-1 w-1 rounded-full bg-current" />
          {done ? "выпущен" : "генерация…"}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-paper/[0.06] pt-3">
        <FieldRow label="Криптоподпись" value="ECDSA-256" />
        <FieldRow label="Реестр" value="0x4f…1c9" />
      </div>
    </div>
  );
}

/* Scene 3 — Продажа iPhone */
function SceneSellIPhone() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="rounded-[10px] border border-brand-500/30 bg-brand-500/[0.05] p-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[8px] bg-paper/[0.04]">
            <IPhoneIcon />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-medium text-paper">
              iPhone 15 Pro 256GB
            </div>
            <div className="font-mono text-[10px] tnum text-paper/50">
              APL-15P-256-TI
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex items-baseline justify-between border-t border-paper/[0.06] pt-2.5">
          <span className="text-[10.5px] text-paper/50">Цена</span>
          <span className="font-mono text-[14px] font-medium tnum text-paper">
            {fmtRu(15600000)} сум
          </span>
        </div>
      </div>
      <FieldRow label="Клиент" value="Алишер К. · HBX-AK-…" />
      <div className="mt-auto flex items-center justify-between rounded-[8px] bg-brand-500 px-3 py-2 text-paper">
        <span className="text-[11px] font-medium">Оформить продажу</span>
        <span aria-hidden>→</span>
      </div>
    </div>
  );
}

function IPhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 text-paper/70" fill="none" aria-hidden>
      <rect x="6" y="2" width="8" height="16" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8.5 4.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="10" cy="16" r="0.6" fill="currentColor" />
    </svg>
  );
}

/* Scene 4 — Рассрочка */
function SceneInstallment() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="text-[10px] uppercase tracking-[0.14em] text-paper/40">
        Срок рассрочки
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: "4 мес", active: false },
          { label: "6 мес", active: true },
          { label: "12 мес", active: false },
        ].map((opt) => (
          <div
            key={opt.label}
            className={[
              "flex items-center justify-center rounded-[8px] py-2 text-[11.5px] font-medium transition-colors duration-200",
              opt.active
                ? "border border-brand-500/40 bg-brand-500/[0.08] text-paper"
                : "border border-paper/[0.08] bg-paper/[0.02] text-paper/45",
            ].join(" ")}
          >
            {opt.label}
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-[10px] border border-paper/[0.08] bg-paper/[0.02] p-3">
        <div className="text-[10px] uppercase tracking-[0.12em] text-paper/40">
          Ежемесячный платёж
        </div>
        <div className="mt-1 font-mono text-[22px] font-medium tracking-[-0.01em] tnum text-paper">
          {fmtRu(2600000)}
          <span className="ml-1 text-[12px] text-paper/50">сум</span>
        </div>
        <div className="mt-2 flex items-center gap-3 border-t border-paper/[0.06] pt-2">
          <span className="font-mono text-[10px] tnum text-brand-500">0%</span>
          <span className="text-[10px] text-paper/45">переплата</span>
          <span className="ml-auto font-mono text-[10px] tnum text-paper/55">
            6 платежей
          </span>
        </div>
      </div>
    </div>
  );
}

/* Scene 5 — График */
const SCHEDULE_ROWS = [
  "1 нояб 2026",
  "1 дек 2026",
  "1 янв 2027",
  "1 февр 2027",
  "1 марта 2027",
  "1 апр 2027",
];

function SceneSchedule() {
  return (
    <div className="flex h-full flex-col gap-1">
      <div className="space-y-1 overflow-hidden">
        {SCHEDULE_ROWS.map((date, i) => (
          <motion.div
            key={date}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.09 }}
            className="flex items-center justify-between rounded-[7px] border border-paper/[0.06] bg-paper/[0.015] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-[5px] border border-paper/[0.08] font-mono text-[9.5px] tnum text-paper/55">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] text-paper/75">{date}</span>
            </div>
            <span className="font-mono text-[11px] tnum text-paper">
              {fmtRu(2600000)} сум
            </span>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.75 }}
        className="mt-auto flex items-baseline justify-between border-t border-paper/[0.06] pt-2"
      >
        <span className="text-[10.5px] text-paper/50">Итого по графику</span>
        <span className="font-mono text-[13px] font-medium tnum text-paper">
          {fmtRu(15600000)} сум
        </span>
      </motion.div>
    </div>
  );
}

/* Scene 6 — Hubi */
function SceneHubi() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // ease-out-quint
      const eased = 1 - Math.pow(1 - p, 5);
      setValue(Math.round(eased * 1248));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-1 text-[9.5px] uppercase tracking-[0.16em] text-paper/40">
          Начислено
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-[36px] font-medium tracking-[-0.03em] tnum text-paper">
            +{fmtRu(value)}
          </span>
          <span className="text-[12px] font-medium text-brand-500">Hubi</span>
        </div>
        <div className="mt-1.5 text-[10.5px] text-paper/45">
          1% с покупки на 15 600 000 сум
        </div>
      </div>

      <div>
        <div className="mb-1 flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-[0.12em] text-paper/40">
            Уровень
          </span>
          <span className="text-[10.5px] text-paper/65">
            Серебро → <span className="text-brand-500">Золото</span>
          </span>
        </div>
        <div className="relative h-1.5 overflow-hidden rounded-full bg-paper/[0.08]">
          <motion.div
            initial={{ width: "36%" }}
            animate={{ width: "72%" }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
          />
        </div>
      </div>
    </div>
  );
}

/* Scene 7 — Аналитика */
const ANALYTICS_BARS = [32, 48, 38, 56, 50, 64, 72, 65, 78, 70, 85, 92];

function SceneAnalytics() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: "Выручка", value: "2,8", unit: "млрд" },
          { label: "Клиенты", value: "48", unit: "" },
          { label: "Чек", value: "17,5", unit: "млн" },
        ].map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.08 }}
            className="rounded-[8px] border border-paper/[0.06] bg-paper/[0.02] p-2"
          >
            <div className="text-[9px] uppercase tracking-[0.12em] text-paper/40">
              {k.label}
            </div>
            <div className="mt-0.5 font-mono text-[14px] font-medium tnum text-paper">
              {k.value}
              {k.unit && (
                <span className="ml-0.5 text-[9px] text-paper/45">
                  {k.unit}
                </span>
              )}
            </div>
            <div className="mt-0.5 font-mono text-[9px] tnum text-brand-500">
              +{i === 0 ? "12,4%" : i === 1 ? "1" : "8,1%"}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[9.5px] uppercase tracking-[0.12em] text-paper/40">
            Выручка · 12 мес
          </span>
          <span className="font-mono text-[9.5px] tnum text-paper/45">
            2026
          </span>
        </div>
        <div className="flex h-12 items-end gap-[2px]">
          {ANALYTICS_BARS.map((v, i) => {
            const isLast = i === ANALYTICS_BARS.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${v}%` }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: 0.35 + i * 0.04,
                }}
                className={[
                  "flex-1 rounded-[2px]",
                  isLast
                    ? "bg-gradient-to-t from-brand-500/60 to-brand-500"
                    : "bg-gradient-to-t from-paper/[0.06] to-paper/[0.18]",
                ].join(" ")}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================ CHIPS ============================== */

type Chip = {
  id: string;
  scenes: SceneId[];
  className: string;
  icon: React.ReactNode;
  title: string;
  value: string;
};

const CHIPS: ReadonlyArray<Chip> = [
  {
    id: "new-client",
    scenes: ["create-client"],
    className: "top-[6%] -left-3 sm:-left-6",
    icon: <ChipDot />,
    title: "Новый клиент",
    value: "Алишер Каримов",
  },
  {
    id: "cid",
    scenes: ["generate-cid"],
    className: "top-[8%] -right-2 sm:-right-6",
    icon: <ChipDot />,
    title: "CID выпущен",
    value: "HBX-AK-7421-9X",
  },
  {
    id: "iphone",
    scenes: ["sell-iphone"],
    className: "bottom-[18%] -right-3 sm:-right-8",
    icon: <ChipDot />,
    title: "iPhone 15 Pro 256GB",
    value: `${fmtRu(15600000)} сум`,
  },
  {
    id: "installment",
    scenes: ["installment", "schedule"],
    className: "bottom-[14%] -left-3 sm:-left-8",
    icon: <ChipDot />,
    title: "Рассрочка · 6 мес",
    value: `6 × ${fmtRu(2600000)}`,
  },
  {
    id: "hubi-earn",
    scenes: ["hubi"],
    className: "top-[10%] -right-3 sm:-right-8",
    icon: <ChipDot />,
    title: "+1 248 Hubi",
    value: "Серебро → Золото",
  },
  {
    id: "revenue",
    scenes: ["analytics"],
    className: "top-[12%] -left-3 sm:-left-8",
    icon: <ChipDot />,
    title: "Выручка",
    value: "+12,4% за месяц",
  },
];

function ChipDot() {
  return (
    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/15">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
    </span>
  );
}

function HeroChips({ sceneId }: { sceneId: SceneId }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
      {CHIPS.map((chip) => (
        <AnimatePresence key={chip.id}>
          {chip.scenes.includes(sceneId) && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE }}
              className={[
                "absolute flex items-center gap-2.5 rounded-[12px] border border-paper/[0.10] bg-ink-900/95 px-3 py-2 shadow-[0_18px_40px_-12px_rgba(2,22,24,0.7)] backdrop-blur-md",
                chip.className,
              ].join(" ")}
            >
              {chip.icon}
              <div className="min-w-0">
                <div className="text-[10.5px] font-medium text-paper">
                  {chip.title}
                </div>
                <div className="font-mono text-[9.5px] tnum text-paper/55">
                  {chip.value}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      ))}
    </div>
  );
}
