"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Chrome } from "./demo/Chrome";
import { Sidebar } from "./demo/Sidebar";
import { SystemPulse } from "./demo/SystemPulse";
import { STEPS, renderStep } from "./demo/Steps";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STEP_DURATION_MS = 6000;

export function Demo() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const active = STEPS[activeIdx];

  useEffect(() => {
    if (!autoplay) return;
    const id = setTimeout(() => {
      setActiveIdx((i) => (i + 1) % STEPS.length);
    }, STEP_DURATION_MS);
    return () => clearTimeout(id);
  }, [activeIdx, autoplay]);

  const handleSelect = (i: number) => {
    setActiveIdx(i);
  };

  const handleRestart = () => {
    setActiveIdx(0);
    setAutoplay(true);
  };

  return (
    <section
      id="product"
      className="relative isolate overflow-hidden border-t border-paper/[0.04] py-24 lg:py-32"
    >
      {/* Ambient field — never on text */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(15,89,88,0.22)_0%,transparent_70%)]"
      />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section opener */}
        <div className="mx-auto max-w-[680px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-brand-500">
              Продукт
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mt-5 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-paper lg:text-[56px]"
          >
            Один интерфейс. Весь бизнес.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="mt-4 text-[15.5px] leading-[1.6] text-paper/55 lg:text-[16.5px]"
          >
            От создания клиента до аналитики — наблюдайте жизненный цикл
            сделки в Hubix в реальном времени.
          </motion.p>
        </div>

        {/* The product surface */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          className="relative mt-14"
        >
          {/* The frame — light product canvas on dark marketing canvas */}
          <div className="relative overflow-hidden rounded-[24px] border border-paper/[0.06] bg-canvas shadow-demo-frame">
            <Chrome stepId={active.id} />

            <div className="flex min-h-[560px]">
              <Sidebar
                steps={STEPS}
                activeIdx={activeIdx}
                onSelect={handleSelect}
              />

              <div className="relative flex flex-1 flex-col overflow-hidden">
                {/* Step eyebrow rail */}
                <div className="relative flex shrink-0 items-center justify-between border-b border-ink-max/[0.04] px-6 py-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-max/45 tnum">
                    {active.eyebrow}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setAutoplay((v) => !v)}
                      className="inline-flex h-7 items-center rounded-[7px] border border-ink-max/[0.06] bg-canvas px-2 text-[11px] text-ink-max/65 transition-colors duration-150 hover:border-ink-max/[0.12] hover:text-ink-max"
                      aria-label={autoplay ? "Остановить демо" : "Возобновить демо"}
                    >
                      {autoplay ? (
                        <>
                          <PauseIcon />
                          <span className="ml-1.5">Пауза</span>
                        </>
                      ) : (
                        <>
                          <PlayIcon />
                          <span className="ml-1.5">Играть</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleRestart}
                      className="inline-flex h-7 items-center rounded-[7px] border border-ink-max/[0.06] bg-canvas px-2 text-[11px] text-ink-max/65 transition-colors duration-150 hover:border-ink-max/[0.12] hover:text-ink-max"
                      aria-label="Сначала"
                    >
                      <RestartIcon />
                      <span className="ml-1.5">Сначала</span>
                    </button>
                  </div>

                  {/* Auto-advance tick — sits on the rail's bottom hairline */}
                  {autoplay && (
                    <motion.div
                      key={`tick-${activeIdx}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: STEP_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left" }}
                      className="absolute bottom-[-1px] left-0 h-[1.5px] w-full bg-brand-500"
                      aria-hidden
                    />
                  )}
                </div>

                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="h-full"
                    >
                      {renderStep(active.id)}
                    </motion.div>
                  </AnimatePresence>
                  <SystemPulse />
                </div>
              </div>
            </div>
          </div>

          {/* Caption below — quiet, considered */}
          <div className="mt-6 flex items-center justify-between px-2 text-[11.5px] text-paper/40">
            <span className="font-mono tnum">karimov.hubix.io · рабочее пространство</span>
            <span>← → для навигации · вход не требуется</span>
          </div>
        </motion.div>
      </div>

      {/* Keyboard navigation */}
      <KeyboardNav
        onPrev={() =>
          setActiveIdx((i) => (i - 1 + STEPS.length) % STEPS.length)
        }
        onNext={() => setActiveIdx((i) => (i + 1) % STEPS.length)}
      />
    </section>
  );
}

function KeyboardNav({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPrev, onNext]);
  return null;
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
      <rect x="3" y="2.5" width="2" height="7" rx="0.6" />
      <rect x="7" y="2.5" width="2" height="7" rx="0.6" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
      <path d="M3 2.5l7 3.5-7 3.5V2.5z" />
    </svg>
  );
}

function RestartIcon() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" aria-hidden>
      <path
        d="M9.5 3.5A4 4 0 1 0 10 6.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M10 1.5v2.5h-2.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
