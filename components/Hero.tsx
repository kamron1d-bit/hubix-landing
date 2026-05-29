"use client";

import { motion } from "framer-motion";
import { HeroStack } from "./HeroStack";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CUSTOMERS = [
  "ATLAS",
  "MERIDIAN",
  "NORTHWIND",
  "CALYX",
  "VANTAGE",
  "OCTANT",
] as const;
// NOTE: customer wordmarks intentionally left in Latin script — they read as
// neutral premium marks. Replace with real Hubix partners (UZAUTO / ARTEL /
// KORZINKA / IMAN, etc.) when the customer list is final.

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      {/* Signature gradient ambient — never on text, only background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(29,141,120,0.10)_0%,transparent_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-ink-900/60 via-ink-max to-ink-max"
      />
      <div
        aria-hidden
        className="stable-grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_30%,transparent_80%)] opacity-60"
      />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Type column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
              <span className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-brand-500">
                Операционная система бизнеса
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              className="mt-7 font-sans text-[48px] font-medium leading-[1.02] tracking-[-0.03em] text-paper sm:text-[58px] lg:text-[78px] lg:leading-[0.98] lg:tracking-[-0.035em]"
            >
              Управляйте бизнесом
              <br />
              <span className="text-paper/70">в одной системе.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
              className="mt-7 max-w-[540px] text-[16.5px] leading-[1.6] text-paper/55 lg:text-[17.5px]"
            >
              Hubix объединяет продажи, клиентов, рассрочки, финансы и
              аналитику в единой платформе — спроектирован для того, как
              современные компании работают на самом деле.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
              className="mt-9 flex flex-col gap-2.5 sm:flex-row"
            >
              <a
                href="#access"
                className="group inline-flex h-12 items-center justify-center rounded-[12px] bg-brand-500 px-6 text-[15px] font-medium text-paper shadow-[0_1px_0_0_rgba(245,245,237,0.14)_inset] transition-colors duration-150 hover:bg-brand-700"
              >
                Получить доступ
                <span
                  aria-hidden
                  className="ml-2 transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
              <a
                href="#tour"
                className="inline-flex h-12 items-center justify-center rounded-[12px] border border-paper/[0.10] bg-paper/[0.02] px-6 text-[15px] font-medium text-paper/90 transition-colors duration-150 hover:border-paper/20 hover:bg-paper/[0.04]"
              >
                Тур по продукту · 90 секунд
              </a>
            </motion.div>
          </div>

          {/* Visual column */}
          <div className="lg:col-span-5">
            <HeroStack />
          </div>
        </div>

        {/* Quiet customer proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
          className="mt-24 lg:mt-32"
        >
          <div className="mb-6 text-center text-[10.5px] uppercase tracking-[0.22em] text-paper/30">
            Компании, работающие на Hubix
          </div>
          <div className="grid grid-cols-3 items-center gap-x-8 gap-y-6 lg:grid-cols-6">
            {CUSTOMERS.map((name) => (
              <div
                key={name}
                className="text-center font-mono text-[12px] font-medium tracking-[0.28em] text-paper/35"
              >
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
