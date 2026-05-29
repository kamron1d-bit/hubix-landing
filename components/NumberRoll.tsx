"use client";

import { animate, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
  value: number;
  duration?: number;
  delay?: number;
  format?: (n: number) => string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function NumberRoll({
  value,
  duration = 0.6,
  delay = 0,
  format = (n) => n.toLocaleString(),
  className,
}: Props) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    mv.set(0);
    const controls = animate(mv, value, {
      duration,
      delay,
      ease: EASE,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [value, duration, delay, mv]);

  return (
    <span className={`tnum ${className ?? ""}`}>{format(Math.round(display))}</span>
  );
}
