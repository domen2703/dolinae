"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useFilm } from "./FilmProvider";

/**
 * Holds the room dark and quiet while the film buffers, then draws the
 * curtain upward. The counter is the only moving thing — restraint on purpose.
 */
export default function Preloader() {
  const { progress, ready } = useFilm();
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const shown = useRef({ value: 0 });
  const [gone, setGone] = useState(false);

  // Eased counter so the number never jumps.
  useEffect(() => {
    gsap.to(shown.current, {
      value: progress,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = String(
            Math.round(shown.current.value * 100)
          ).padStart(2, "0");
        }
      },
    });
  }, [progress]);

  useEffect(() => {
    if (!ready || !rootRef.current) return;
    const tl = gsap.timeline({
      delay: 0.45,
      onComplete: () => setGone(true),
    });
    tl.to("[data-loader-fade]", {
      autoAlpha: 0,
      y: -14,
      duration: 0.7,
      ease: "power3.inOut",
    }).to(
      rootRef.current,
      {
        yPercent: -100,
        duration: 1.15,
        ease: "power4.inOut",
      },
      "-=0.15"
    );
  }, [ready]);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden={ready}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-espresso"
    >
      <div data-loader-fade className="flex flex-col items-center gap-10">
        <Image
          src="/brand/wordmark-cream.png"
          alt="Dolinaé"
          width={200}
          height={56}
          priority
          className="h-auto w-40 opacity-90 md:w-48"
        />
        <div className="flex items-baseline gap-2 text-cream/60">
          <span
            ref={countRef}
            className="tabular-nums text-sm font-light tracking-wide2"
          >
            00
          </span>
          <span className="text-[10px] uppercase tracking-eyebrow">
            preparing the film
          </span>
        </div>
      </div>
    </div>
  );
}
