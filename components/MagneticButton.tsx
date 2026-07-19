"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost" | "ghost-dark";
  breathe?: boolean;
  className?: string;
};

/**
 * A button that leans gently toward the cursor — a few pixels only,
 * on a soft spring, so the movement reads as weight rather than a trick.
 */
export default function MagneticButton({
  children,
  href,
  variant = "primary",
  breathe = false,
  className = "",
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 16, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 140, damping: 16, mass: 0.35 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={reduced ? undefined : { x: sx, y: sy }}
      className={[
        "btn",
        `btn-${variant}`,
        breathe && !reduced ? "btn-breathe" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </motion.a>
  );
}
