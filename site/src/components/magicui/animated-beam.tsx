"use client";

// Own-your-code AnimatedBeam (Magic UI style): an SVG path between two elements
// with a gradient that travels along it. Recomputes on resize.
import { type RefObject, useEffect, useId, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  vertical?: boolean;
  duration?: number;
  delay?: number;
};

export function AnimatedBeam({ containerRef, fromRef, toRef, vertical = false, duration = 2.4, delay = 0 }: Props) {
  const id = useId();
  const [path, setPath] = useState("");
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => {
      const c = containerRef.current?.getBoundingClientRect();
      const a = fromRef.current?.getBoundingClientRect();
      const b = toRef.current?.getBoundingClientRect();
      if (!c || !a || !b) return;
      setBox({ w: c.width, h: c.height });
      if (vertical) {
        const x = a.left - c.left + a.width / 2;
        setPath(`M ${x},${a.bottom - c.top} L ${b.left - c.left + b.width / 2},${b.top - c.top}`);
      } else {
        const y = a.top - c.top + a.height / 2;
        setPath(`M ${a.right - c.left},${y} L ${b.left - c.left},${b.top - c.top + b.height / 2}`);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [containerRef, fromRef, toRef, vertical]);

  if (!path) return null;
  const axis = vertical ? { y1: ["0%", "100%"], y2: ["10%", "110%"], x1: ["0%", "0%"], x2: ["0%", "0%"] } : { x1: ["0%", "100%"], x2: ["10%", "110%"], y1: ["0%", "0%"], y2: ["0%", "0%"] };

  return (
    <svg aria-hidden="true" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} className="pointer-events-none absolute left-0 top-0">
      <path d={path} stroke="oklch(92.9% 0.013 255.508)" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d={path} stroke={`url(#${id})`} strokeWidth={3} strokeLinecap="round" fill="none" />
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={axis}
          transition={{ duration, delay, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
        >
          <stop stopColor="var(--color-accent)" stopOpacity="0" />
          <stop offset="40%" stopColor="var(--color-accent)" />
          <stop offset="60%" stopColor="var(--color-postit-orange)" />
          <stop offset="100%" stopColor="var(--color-postit-orange)" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
