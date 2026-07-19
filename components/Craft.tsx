"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Craft() {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useReveals(ref);

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="craft"
      ref={ref}
      className="relative min-h-[110vh] overflow-hidden bg-espresso"
    >
      <div ref={imgRef} className="absolute -inset-y-[12%] inset-x-0">
        <Image
          src="/stills/still-craft.jpg"
          alt="A Dolinaé can on sunlit limestone in a Slovenian courtyard"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(95% 85% at 20% 78%, rgba(43,34,20,0.62) 0%, rgba(43,34,20,0.2) 52%, transparent 74%), linear-gradient(to top, rgba(43,34,20,0.66) 0%, rgba(43,34,20,0.2) 45%, rgba(43,34,20,0.08) 100%)",
        }}
      />

      <div className="relative flex min-h-[110vh] items-end px-6 pb-28 pt-40 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="max-w-2xl">
            <p data-reveal className="eyebrow mb-6 text-honey">
              Crafted Locally
            </p>
            <h2
              data-reveal
              className="display max-w-[13ch] text-[clamp(2.1rem,4.2vw,3.9rem)] text-cream"
            >
              Pressed in the valleys <em>of Slovenia.</em>
            </h2>
            <p
              data-reveal
              className="body-copy mt-7 max-w-md text-[0.93rem] text-cream/80"
            >
              One press, one bottling line, one stretch of limestone country
              between the Alps and the Adriatic. Small batches mean we taste
              every run — and every can carries the week it was made.
            </p>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-8">
              {[
                ["1", "press house"],
                ["14", "partner growers"],
                ["60 km", "furthest orchard"],
              ].map(([v, l], i) => (
                <div
                  key={l}
                  data-reveal
                  data-reveal-delay={String(i * 0.1)}
                  className="border-t border-cream/25 pt-4"
                >
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-3xl text-cream">{v}</dd>
                  <dd className="eyebrow mt-2 text-cream/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
