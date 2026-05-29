"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HubixLogo } from "./HubixLogo";

const NAV_LINKS = [
  { label: "Продукт", href: "#product" },
  { label: "Клиенты", href: "#customers" },
  { label: "Цены", href: "#pricing" },
  { label: "Компания", href: "#company" },
] as const;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "bg-ink-max/70 backdrop-blur-xl border-b border-paper/[0.06]"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <a
          href="#"
          aria-label="Hubix — home"
          className="flex items-center gap-2 text-paper"
        >
          <HubixLogo className="h-[22px] w-auto" />
          <span
            className="ml-2 hidden text-[11px] uppercase tracking-[0.18em] text-paper/40 sm:inline-block"
            aria-hidden
          >
            os
          </span>
        </a>

        <nav
          className="hidden items-center gap-9 md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13.5px] text-paper/60 transition-colors duration-150 hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href="#signin"
            className="hidden h-9 items-center rounded-[10px] px-3 text-[13.5px] text-paper/70 transition-colors duration-150 hover:text-paper sm:inline-flex"
          >
            Войти
          </a>
          <a
            href="#access"
            className="group inline-flex h-9 items-center rounded-[10px] bg-brand-500 px-3.5 text-[13.5px] font-medium text-paper shadow-[0_1px_0_0_rgba(245,245,237,0.12)_inset] transition-colors duration-150 hover:bg-brand-700"
          >
            Получить доступ
            <span
              aria-hidden
              className="ml-1.5 inline-block translate-x-0 transition-transform duration-150 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
