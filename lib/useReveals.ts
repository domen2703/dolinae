"use client";

import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Animates two shared primitives inside a section:
 *  - [data-reveal]        soft rise + de-blur
 *  - [data-reveal-line]   masked line reveal (each line slides up from its own mask)
 */
export function useReveals(scope: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !scope.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power3.out",
          delay: Number(el.dataset.revealDelay ?? 0),
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
          },
        });
      });

      const lines = gsap.utils.toArray<HTMLElement>("[data-reveal-line] > span");
      if (lines.length) {
        ScrollTrigger.batch(lines, {
          start: "top 88%",
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              duration: 1.35,
              ease: "power4.out",
              stagger: 0.09,
            }),
        });
      }
    }, scope);

    return () => ctx.revert();
  }, [reduced, scope]);
}
