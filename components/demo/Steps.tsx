"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NumberRoll } from "../NumberRoll";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type StepId =
  | "create-client"
  | "generate-cid"
  | "sell-product"
  | "installment-plan"
  | "hubi-rewards"
  | "analytics";

export type StepDescriptor = {
  id: StepId;
  label: string;
  sub: string;
  eyebrow: string;
  title: string;
};

export const STEPS: ReadonlyArray<StepDescriptor> = [
  {
    id: "create-client",
    label: "Создание клиента",
    sub: "Онбординг за секунды",
    eyebrow: "01 · Клиенты",
    title: "Создание нового клиента",
  },
  {
    id: "generate-cid",
    label: "Выпуск CID",
    sub: "Уникальный идентификатор",
    eyebrow: "02 · Идентификация",
    title: "Выпуск CID для клиента",
  },
  {
    id: "sell-product",
    label: "Продажа iPhone",
    sub: "Закрыть сделку",
    eyebrow: "03 · Продажи",
    title: "Оформление продажи",
  },
  {
    id: "installment-plan",
    label: "Рассрочка",
    sub: "График платежей",
    eyebrow: "04 · Финансы",
    title: "Оформление рассрочки на 6 месяцев",
  },
  {
    id: "hubi-rewards",
    label: "Начисление Hubi",
    sub: "Программа лояльности",
    eyebrow: "05 · Hubi",
    title: "Начисление Hubi-баллов",
  },
  {
    id: "analytics",
    label: "Обновление аналитики",
    sub: "Данные в реальном времени",
    eyebrow: "06 · Аналитика",
    title: "Обновление аналитики бизнеса",
  },
] as const;

/* --------------------------- helpers --------------------------- */

function fmtRu(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const formatRu = (n: number) => fmtRu(n);

/* ----------------------------- shared atoms ----------------------------- */

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-full grid-cols-1 gap-4 overflow-y-auto p-6 lg:grid-cols-12">
      {children}
    </div>
  );
}

function Card({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={[
        "rounded-[14px] border border-ink-max/[0.06] bg-canvas",
        "shadow-[0_1px_0_0_rgba(2,22,24,0.03)]",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-center gap-1.5">
      <span className="h-1 w-1 rounded-full bg-brand-500" />
      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand-700">
        {children}
      </span>
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-ink-700 to-ink-900 font-mono text-[10.5px] font-medium tnum text-paper">
      {initials}
    </div>
  );
}

/* ------------------------ typewriter helper hook ----------------------- */

function useTypewriter(target: string, opts: { delay: number; speed?: number }) {
  const [value, setValue] = useState("");
  const { delay, speed = 38 } = opts;

  useEffect(() => {
    setValue("");
    let i = 0;
    const start = setTimeout(() => {
      const id = setInterval(() => {
        i++;
        setValue(target.slice(0, i));
        if (i >= target.length) clearInterval(id);
      }, speed);
    }, delay);
    return () => clearTimeout(start);
  }, [target, delay, speed]);

  return value;
}

/* ============================== STEP 1 ================================ */

const CLIENT_NAME = "Алишер Каримов";
const CLIENT_PHONE = "+998 90 123-45-67";
const CLIENT_COMPANY = "ООО «Каримов Тех»";

export function CreateClientStep() {
  const name = useTypewriter(CLIENT_NAME, { delay: 350, speed: 48 });
  const phone = useTypewriter(CLIENT_PHONE, { delay: 1500, speed: 38 });
  const company = useTypewriter(CLIENT_COMPANY, { delay: 2500, speed: 32 });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setSubmitting(true), 3500);
    const b = setTimeout(() => setSubmitted(true), 4100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <Container>
      <div className="lg:col-span-7">
        <Eyebrow>Новый клиент</Eyebrow>
        <h3 className="mb-5 text-[22px] font-medium tracking-[-0.02em] text-ink-max">
          Онбординг клиента
        </h3>

        <Card className="p-5">
          <FormField label="ФИО клиента" value={name} caret={!submitting} />
          <Divider />
          <FormField
            label="Телефон"
            value={phone}
            caret={!submitting && name.length === CLIENT_NAME.length}
          />
          <Divider />
          <FormField
            label="Компания"
            value={company}
            caret={!submitting && phone.length === CLIENT_PHONE.length}
          />
          <Divider />
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2">
              <span className="text-[11.5px] text-ink-max/50">Регион</span>
              <span className="rounded-[6px] border border-ink-max/[0.08] bg-ink-max/[0.02] px-2 py-0.5 font-mono text-[10.5px] tnum text-ink-max/75">
                TAS-UZ
              </span>
            </div>
            <motion.button
              animate={{
                backgroundColor: submitting ? "#107361" : "#1D8D78",
                scale: submitting ? 0.98 : 1,
              }}
              transition={{ duration: 0.2, ease: EASE }}
              className="inline-flex h-9 items-center rounded-[10px] px-4 text-[12.5px] font-medium text-paper"
            >
              {submitting
                ? "Сохранение…"
                : submitted
                  ? "Сохранено"
                  : "Создать клиента"}
              <span aria-hidden className="ml-1.5">
                →
              </span>
            </motion.button>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Eyebrow>Недавние клиенты</Eyebrow>
        <h3 className="mb-5 text-[14.5px] font-medium tracking-[-0.01em] text-ink-max/75">
          48 активных
        </h3>

        <div className="space-y-2">
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <ClientRow
                initials="АК"
                name="Алишер Каримов"
                meta="Создан · только что"
                accent
              />
            </motion.div>
          )}
          <ClientRow
            initials="КЮ"
            name="Камола Юсупова"
            meta="Активен · 12 продаж"
          />
          <ClientRow
            initials="ЗР"
            name="Зафар Рахимов"
            meta="Активен · 4 продажи"
          />
          <ClientRow
            initials="НТ"
            name="Нодира Турсунова"
            meta="Активен · 28 продаж"
          />
          <ClientRow
            initials="ШМ"
            name="Шерзод Махмудов"
            meta="Активен · 9 продаж"
          />
        </div>
      </div>
    </Container>
  );
}

function FormField({
  label,
  value,
  caret,
}: {
  label: string;
  value: string;
  caret: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between py-3">
      <span className="text-[11.5px] uppercase tracking-[0.12em] text-ink-max/40">
        {label}
      </span>
      <span className="font-mono text-[13.5px] text-ink-max">
        {value || <span className="text-ink-max/25">—</span>}
        {caret && (
          <span className="ml-0.5 inline-block h-[14px] w-[1.5px] -translate-y-[1px] translate-x-[1px] animate-pulse-dot bg-brand-500 align-middle" />
        )}
      </span>
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-ink-max/[0.06]" />;
}

function ClientRow({
  initials,
  name,
  meta,
  accent,
}: {
  initials: string;
  name: string;
  meta: string;
  accent?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-center gap-3 rounded-[12px] border bg-canvas px-3.5 py-2.5 transition-colors duration-150",
        accent
          ? "border-brand-500/40 shadow-[0_0_0_3px_rgba(29,141,120,0.08)]"
          : "border-ink-max/[0.06] hover:border-ink-max/[0.12]",
      ].join(" ")}
    >
      <Avatar initials={initials} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium text-ink-max">{name}</div>
        <div className="truncate text-[11px] text-ink-max/50">{meta}</div>
      </div>
      {accent && (
        <span className="rounded-full bg-brand-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-brand-700">
          новый
        </span>
      )}
    </div>
  );
}

/* ============================== STEP 2 ================================ */

const CID_FINAL = "HBX-AK-7421-9X";
const SCRAMBLE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function GenerateCIDStep() {
  const [cid, setCid] = useState("HBX-XX-XXXX-XX");
  const [issued, setIssued] = useState(false);

  useEffect(() => {
    const start = setTimeout(() => {
      let frame = 0;
      const total = 28;
      const id = setInterval(() => {
        frame++;
        if (frame >= total) {
          clearInterval(id);
          setCid(CID_FINAL);
          setTimeout(() => setIssued(true), 280);
          return;
        }
        const locked = Math.floor((frame / total) * CID_FINAL.length);
        let next = "";
        for (let i = 0; i < CID_FINAL.length; i++) {
          const ch = CID_FINAL[i];
          if (i < locked || ch === "-") {
            next += ch;
          } else {
            next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }
        }
        setCid(next);
      }, 55);
    }, 600);
    return () => clearTimeout(start);
  }, []);

  return (
    <Container>
      <div className="lg:col-span-7">
        <Eyebrow>Идентификация</Eyebrow>
        <h3 className="mb-5 text-[22px] font-medium tracking-[-0.02em] text-ink-max">
          Выпуск CID для Алишера Каримова
        </h3>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-max/[0.06] px-5 py-3.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-max/45">
              Идентификатор клиента
            </span>
            <span
              className={[
                "font-mono text-[10px] uppercase tracking-[0.12em]",
                issued ? "text-brand-500" : "text-ink-max/45",
              ].join(" ")}
            >
              {issued ? "● выпущен" : "○ генерация"}
            </span>
          </div>

          <div className="px-5 py-7">
            <div className="text-center">
              <div
                className={[
                  "font-mono text-[34px] font-medium tracking-[0.08em] tnum transition-colors duration-300",
                  issued ? "text-ink-max" : "text-ink-max/80",
                ].join(" ")}
              >
                {cid}
              </div>
              <div className="mt-2 text-[11.5px] text-ink-max/45">
                256-bit · Криптоподпись · Уникальный
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-ink-max/[0.06] pt-5">
              <Meta label="Регион" value="TAS-UZ" />
              <Meta label="Реестр" value="0x4f…1c9" mono />
              <Meta
                label="Выпущен"
                value={issued ? "только что" : "—"}
                accent={issued}
              />
            </div>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Eyebrow>Клиент</Eyebrow>
        <h3 className="mb-5 text-[14.5px] font-medium tracking-[-0.01em] text-ink-max/75">
          Алишер Каримов
        </h3>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Avatar initials="АК" />
            <div className="min-w-0 flex-1">
              <div className="text-[13.5px] font-medium text-ink-max">
                Алишер Каримов
              </div>
              <div className="text-[11.5px] text-ink-max/50">
                +998 90 123-45-67
              </div>
            </div>
            {issued && (
              <motion.span
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="rounded-full bg-brand-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-brand-700"
              >
                CID присвоен
              </motion.span>
            )}
          </div>
          <Divider />
          <div className="space-y-2 pt-4">
            <RowFact label="Тариф" value="Стандарт" />
            <RowFact label="Регион" value="TAS-UZ" mono />
            <RowFact
              label="CID"
              value={issued ? CID_FINAL : "—"}
              mono
              accent={issued}
            />
          </div>
        </Card>
      </div>
    </Container>
  );
}

function Meta({
  label,
  value,
  mono,
  accent,
}: {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink-max/40">
        {label}
      </div>
      <div
        className={[
          "mt-1 text-[12.5px]",
          mono ? "font-mono tnum" : "",
          accent ? "text-brand-700" : "text-ink-max",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}

function RowFact({
  label,
  value,
  mono,
  accent,
}: {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-[11.5px] text-ink-max/50">{label}</span>
      <span
        className={[
          "text-[12.5px]",
          mono ? "font-mono tnum" : "",
          accent ? "text-brand-700" : "text-ink-max",
        ].join(" ")}
      >
        {value}
      </span>
    </div>
  );
}

/* ============================== STEP 3 ================================ */

export function SellProductStep() {
  const [stage, setStage] = useState<"browse" | "added" | "confirmed">("browse");

  useEffect(() => {
    const a = setTimeout(() => setStage("added"), 1100);
    const b = setTimeout(() => setStage("confirmed"), 2400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <Container>
      <div className="lg:col-span-7">
        <Eyebrow>Продажа</Eyebrow>
        <h3 className="mb-5 text-[22px] font-medium tracking-[-0.02em] text-ink-max">
          Продажа Алишеру Каримову
        </h3>

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-max/45">
              Каталог
            </span>
            <span className="font-mono text-[10.5px] tnum text-ink-max/45">
              24 SKU
            </span>
          </div>
          <ProductRow
            sku="APL-15P-256-TI"
            name="iPhone 15 Pro 256GB"
            price={`${fmtRu(15600000)} сум`}
            selected={stage !== "browse"}
            adding={stage === "added"}
          />
          <ProductRow
            sku="APL-15-256-BK"
            name="iPhone 15 256GB"
            price={`${fmtRu(11200000)} сум`}
            muted
          />
          <ProductRow
            sku="APL-APP2"
            name="AirPods Pro 2"
            price={`${fmtRu(1850000)} сум`}
            muted
          />
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Eyebrow>Заказ №ORD-2841</Eyebrow>
        <h3 className="mb-5 text-[14.5px] font-medium tracking-[-0.01em] text-ink-max/75">
          Текущая продажа
        </h3>

        <Card className="overflow-hidden">
          <div className="border-b border-ink-max/[0.06] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Avatar initials="АК" />
              <div className="min-w-0">
                <div className="text-[12.5px] font-medium text-ink-max">
                  Алишер Каримов
                </div>
                <div className="font-mono text-[10.5px] tnum text-ink-max/50">
                  HBX-AK-7421-9X
                </div>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="min-h-[64px]">
              {stage === "browse" ? (
                <EmptyState />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex items-center justify-between rounded-[10px] border border-ink-max/[0.06] bg-ink-max/[0.015] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-medium text-ink-max">
                      iPhone 15 Pro 256GB
                    </div>
                    <div className="font-mono text-[10px] tnum text-ink-max/50">
                      APL-15P-256-TI · 1 шт.
                    </div>
                  </div>
                  <div className="font-mono text-[13px] tnum text-ink-max">
                    {fmtRu(15600000)}
                  </div>
                </motion.div>
              )}
            </div>

            <Divider />

            <div className="space-y-1.5 pt-4">
              <RowFact
                label="Сумма"
                value={stage === "browse" ? "0" : fmtRu(15600000)}
                mono
              />
              <RowFact
                label="НДС (12%)"
                value={stage === "browse" ? "0" : fmtRu(1872000)}
                mono
              />
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-[12.5px] font-medium text-ink-max">
                  К оплате
                </span>
                <motion.span
                  key={stage}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="font-mono text-[16px] font-medium tnum text-ink-max"
                >
                  {stage === "browse" ? "0" : fmtRu(17472000)}
                  <span className="ml-1 text-[10.5px] text-ink-max/50">
                    сум
                  </span>
                </motion.span>
              </div>
            </div>

            <motion.div
              animate={{
                backgroundColor: stage === "confirmed" ? "#107361" : "#1D8D78",
              }}
              transition={{ duration: 0.25, ease: EASE }}
              className="mt-4 flex h-10 items-center justify-center rounded-[10px] text-[12.5px] font-medium text-paper"
            >
              {stage === "confirmed"
                ? "Продажа оформлена"
                : stage === "added"
                  ? "Оформляем…"
                  : "Добавить в заказ"}
              <span aria-hidden className="ml-1.5">
                →
              </span>
            </motion.div>
          </div>
        </Card>
      </div>
    </Container>
  );
}

function ProductRow({
  sku,
  name,
  price,
  selected,
  adding,
  muted,
}: {
  sku: string;
  name: string;
  price: string;
  selected?: boolean;
  adding?: boolean;
  muted?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-center justify-between rounded-[10px] border bg-canvas px-3.5 py-3 transition-colors duration-200",
        selected
          ? "border-brand-500/40 shadow-[0_0_0_3px_rgba(29,141,120,0.08)]"
          : "border-ink-max/[0.06]",
        muted ? "opacity-55" : "",
        "mb-1.5 last:mb-0",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div
          className={[
            "grid h-8 w-8 place-items-center rounded-[8px] border",
            selected
              ? "border-brand-500/40 bg-brand-500/10 text-brand-700"
              : "border-ink-max/[0.06] bg-ink-max/[0.02] text-ink-max/55",
          ].join(" ")}
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
            <rect
              x="2.5"
              y="2.5"
              width="11"
              height="11"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M2.5 7h11" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
        <div>
          <div className="text-[12.5px] font-medium text-ink-max">{name}</div>
          <div className="font-mono text-[10.5px] tnum text-ink-max/50">
            {sku}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="font-mono text-[12.5px] tnum text-ink-max">
          {price}
        </div>
        {adding && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-full bg-brand-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-brand-700"
          >
            в заказ
          </motion.span>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex items-center justify-center rounded-[10px] border border-dashed border-ink-max/[0.08] py-4 text-[11.5px] text-ink-max/40">
      В заказе пока нет товаров
    </div>
  );
}

/* ============================== STEP 4 ================================ */

const INSTALLMENT_PER_MONTH = 2912000;
const INSTALLMENT_TOTAL = 17472000;

const INSTALLMENTS: ReadonlyArray<{ date: string }> = [
  { date: "1 нояб. 2026" },
  { date: "1 дек. 2026" },
  { date: "1 янв. 2027" },
  { date: "1 февр. 2027" },
  { date: "1 марта 2027" },
  { date: "1 апр. 2027" },
];

export function InstallmentPlanStep() {
  return (
    <Container>
      <div className="lg:col-span-7">
        <Eyebrow>Финансы</Eyebrow>
        <h3 className="mb-5 text-[22px] font-medium tracking-[-0.02em] text-ink-max">
          Рассрочка на 6 месяцев
        </h3>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-max/[0.06] px-5 py-3.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-max/45">
              График платежей
            </span>
            <span className="font-mono text-[10.5px] tnum text-brand-700">
              6 × ежемесячно
            </span>
          </div>

          <div className="divide-y divide-ink-max/[0.06]">
            {INSTALLMENTS.map((row, i) => (
              <motion.div
                key={row.date}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: 0.4 + i * 0.12,
                }}
                className="flex items-center justify-between px-5 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-8 w-8 place-items-center rounded-[8px] border border-ink-max/[0.06] bg-ink-max/[0.02] font-mono text-[11px] font-medium tnum text-ink-max/65">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="text-[12.5px] font-medium text-ink-max">
                      {row.date}
                    </div>
                    <div className="text-[10.5px] text-ink-max/50">
                      {i === 0 ? "К оплате сейчас" : "Запланирован"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-mono text-[12.5px] tnum text-ink-max">
                    {fmtRu(INSTALLMENT_PER_MONTH)} сум
                  </div>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.4 + i * 0.12 + 0.25,
                    }}
                    className={[
                      "rounded-full px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em]",
                      i === 0
                        ? "bg-brand-500/10 text-brand-700"
                        : "bg-ink-max/[0.04] text-ink-max/55",
                    ].join(" ")}
                  >
                    {i === 0 ? "активный" : "в очереди"}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-ink-max/[0.06] bg-ink-max/[0.015] px-5 py-3">
            <span className="text-[11.5px] text-ink-max/60">
              Итого по графику
            </span>
            <span className="font-mono text-[14px] font-medium tnum text-ink-max">
              {fmtRu(INSTALLMENT_TOTAL)} сум
            </span>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Eyebrow>Сводка</Eyebrow>
        <h3 className="mb-5 text-[14.5px] font-medium tracking-[-0.01em] text-ink-max/75">
          Заказ №ORD-2841
        </h3>

        <Card className="p-4">
          <div className="space-y-1.5">
            <RowFact label="Клиент" value="Алишер Каримов" />
            <RowFact label="CID" value="HBX-AK-7421-9X" mono />
            <RowFact label="Товар" value="iPhone 15 Pro 256GB" />
            <RowFact
              label="Сумма заказа"
              value={`${fmtRu(INSTALLMENT_TOTAL)} сум`}
              mono
            />
          </div>
          <Divider />
          <div className="space-y-1.5 pt-4">
            <RowFact label="Периодичность" value="Ежемесячно" />
            <RowFact label="Ставка" value="0,00%" mono accent />
            <RowFact label="Первый платёж" value="1 нояб. 2026" />
            <RowFact label="Последний платёж" value="1 апр. 2027" />
          </div>
        </Card>

        <Card className="mt-3 p-4" delay={0.4}>
          <div className="flex items-start gap-3">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-brand-500/10 text-brand-700">
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8l3.5 3.5L13 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-[12.5px] font-medium text-ink-max">
                Автосписание настроено
              </div>
              <div className="mt-0.5 text-[11px] text-ink-max/55">
                Списания происходят с основного счёта по графику.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Container>
  );
}

/* ============================== STEP 5 ================================ */

const HUBI_AWARDED = 1248;

export function HubiRewardsStep() {
  return (
    <Container>
      <div className="lg:col-span-7">
        <Eyebrow>Лояльность · Hubi</Eyebrow>
        <h3 className="mb-5 text-[22px] font-medium tracking-[-0.02em] text-ink-max">
          Начисление Hubi-баллов
        </h3>

        <Card className="overflow-hidden">
          <div className="relative px-7 py-9">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 mx-auto h-[160px] w-[160px] -translate-y-1/3 rounded-full bg-brand-500/10 blur-2xl"
            />
            <div className="relative text-center">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/5 px-2.5 py-1">
                <span className="h-1 w-1 rounded-full bg-brand-500" />
                <span className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-brand-700">
                  Hubi начислены
                </span>
              </div>
              <div className="mt-1 font-mono text-[64px] font-medium leading-none tracking-[-0.04em] tnum text-ink-max">
                +<NumberRoll value={HUBI_AWARDED} duration={1.4} delay={0.2} format={formatRu} />
              </div>
              <div className="mt-3 text-[12px] text-ink-max/50">
                +1 248 баллов за заказ №ORD-2841
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-ink-max/[0.06] pt-5">
              <Meta label="Ставка" value="× 1,0" mono />
              <Meta label="Сумма" value={`${fmtRu(15600000)}`} mono />
              <Meta label="Бонус" value="× 0,0" mono />
            </div>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Eyebrow>Участник</Eyebrow>
        <h3 className="mb-5 text-[14.5px] font-medium tracking-[-0.01em] text-ink-max/75">
          Алишер Каримов
        </h3>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Avatar initials="АК" />
            <div className="min-w-0 flex-1">
              <div className="text-[13.5px] font-medium text-ink-max">
                Алишер Каримов
              </div>
              <div className="font-mono text-[10.5px] tnum text-ink-max/50">
                HBX-AK-7421-9X
              </div>
            </div>
          </div>

          <Divider />

          <div className="space-y-3 pt-4">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-[11.5px] text-ink-max/55">Уровень</span>
                <span className="text-[12.5px] font-medium text-ink-max">
                  Серебро → <span className="text-brand-700">Золото</span>
                </span>
              </div>
              <div className="relative h-1.5 overflow-hidden rounded-full bg-ink-max/[0.06]">
                <motion.div
                  initial={{ width: "36%" }}
                  animate={{ width: "72%" }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between font-mono text-[10px] tnum text-ink-max/40">
                <span>2 148 баллов</span>
                <span>3 000 баллов</span>
              </div>
            </div>
          </div>

          <Divider />

          <div className="space-y-1.5 pt-4">
            <RowFact label="Всего баллов" value="2 148" mono />
            <RowFact label="Начислено сейчас" value="+1 248" mono accent />
            <RowFact label="Множитель" value="× 1,0" mono />
          </div>
        </Card>
      </div>
    </Container>
  );
}

/* ============================== STEP 6 ================================ */

const CHART_DATA = [38, 52, 41, 58, 49, 64, 71, 63, 78, 72, 85, 92];
const CHART_MONTHS = [
  "ИЮН",
  "ИЮЛ",
  "АВГ",
  "СЕН",
  "ОКТ",
  "НОЯ",
  "ДЕК",
  "ЯНВ",
  "ФЕВ",
  "МАР",
  "АПР",
  "МАЙ",
];

export function AnalyticsStep() {
  return (
    <Container>
      <div className="lg:col-span-12">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>Аналитика</Eyebrow>
            <h3 className="text-[22px] font-medium tracking-[-0.02em] text-ink-max">
              Выручка в реальном времени
            </h3>
            <p className="mt-1 text-[12.5px] text-ink-max/50">
              Обновлено 1 сек. назад · Учтён заказ Алишера Каримова №ORD-2841
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-[8px] border border-ink-max/[0.06] bg-ink-max/[0.02] px-2.5 py-1 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
            <span className="font-mono text-[10.5px] tnum text-ink-max/65">
              онлайн
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Kpi
            label="Выручка · месяц"
            value={2996}
            suffix=" млн сум"
            delta="+12,4%"
            delay={0.1}
          />
          <Kpi
            label="Активные клиенты"
            value={48}
            delta="+1"
            delay={0.18}
          />
          <Kpi
            label="Средний чек"
            value={8540}
            suffix=" тыс. сум"
            delta="+8,1%"
            delay={0.26}
          />
        </div>

        <Card className="mt-3 p-5" delay={0.34}>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-max/45">
              Выручка · последние 12 мес.
            </span>
            <div className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brand-500" />
              <span className="font-mono text-[10.5px] tnum text-ink-max/60">
                2026
              </span>
            </div>
          </div>
          <div className="flex h-32 items-end gap-1.5">
            {CHART_DATA.map((v, i) => {
              const isLast = i === CHART_DATA.length - 1;
              return (
                <motion.div
                  key={i}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: `${v}%`, opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    ease: EASE,
                    delay: 0.4 + i * 0.05,
                  }}
                  className={[
                    "relative flex-1 rounded-[3px]",
                    isLast
                      ? "bg-gradient-to-t from-brand-500/60 to-brand-500"
                      : "bg-gradient-to-t from-ink-max/[0.06] to-ink-max/[0.18]",
                  ].join(" ")}
                >
                  {isLast && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: EASE, delay: 1.05 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-ink-max px-1.5 py-0.5 font-mono text-[9.5px] tnum text-paper"
                    >
                      354 млн
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] tnum text-ink-max/35">
            {CHART_MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </Card>
      </div>
    </Container>
  );
}

function Kpi({
  label,
  value,
  prefix,
  suffix,
  delta,
  delay = 0,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  delay?: number;
}) {
  return (
    <Card className="p-4" delay={delay}>
      <div className="text-[10.5px] uppercase tracking-[0.14em] text-ink-max/45">
        {label}
      </div>
      <div className="mt-2 font-mono text-[26px] font-medium leading-none tracking-[-0.02em] tnum text-ink-max">
        {prefix}
        <NumberRoll
          value={value}
          duration={0.9}
          delay={delay + 0.1}
          format={formatRu}
        />
        {suffix && (
          <span className="ml-0.5 text-[12px] font-normal text-ink-max/50">
            {suffix}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className="font-mono text-[10.5px] tnum text-brand-700">
          {delta}
        </span>
        <span className="text-[10.5px] text-ink-max/40">к прошлому периоду</span>
      </div>
    </Card>
  );
}

/* ----------------------------- step registry --------------------------- */

export function renderStep(id: StepId) {
  switch (id) {
    case "create-client":
      return <CreateClientStep />;
    case "generate-cid":
      return <GenerateCIDStep />;
    case "sell-product":
      return <SellProductStep />;
    case "installment-plan":
      return <InstallmentPlanStep />;
    case "hubi-rewards":
      return <HubiRewardsStep />;
    case "analytics":
      return <AnalyticsStep />;
  }
}
