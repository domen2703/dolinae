"use client";

import { useRef } from "react";
import { useReveals } from "@/lib/useReveals";

const BENEFITS = [
  {
    title: "Steady energy",
    copy: "Honey's slow-release sugars keep you level through long afternoons — no spike, no crash, no synthetic caffeine.",
  },
  {
    title: "Real hydration",
    copy: "Mineral-light alpine water with natural fruit electrolytes, made for training days and travel days alike.",
  },
  {
    title: "Honest recovery",
    copy: "Vitamin C from pressed lemon and polyphenols from dark fruit — the quiet work of ingredients doing their job.",
  },
];

export default function Benefits() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  return (
    <section
      id="performance"
      ref={ref}
      className="bg-cream px-6 py-32 md:px-12 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-reveal className="eyebrow mb-6 text-amber">
              Performance, naturally
            </p>
            <h2
              data-reveal
              className="display max-w-[12ch] text-[clamp(2rem,3.8vw,3.4rem)] text-ink"
            >
              Made for days that <em>ask more.</em>
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ul>
              {BENEFITS.map((b, i) => (
                <li
                  key={b.title}
                  data-reveal
                  data-reveal-delay={String(i * 0.1)}
                  className="hairline-t grid gap-3 py-10 md:grid-cols-12 md:gap-6"
                >
                  <h3 className="display text-xl text-ink md:col-span-5">
                    {b.title}
                  </h3>
                  <p className="body-copy text-[0.9rem] text-ink/65 md:col-span-7">
                    {b.copy}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <blockquote
          data-reveal
          className="hairline-t mt-28 grid gap-8 pt-20 md:grid-cols-12"
        >
          <p className="display text-[clamp(1.6rem,3vw,2.6rem)] text-ink md:col-span-8 md:col-start-3">
            “The first drink in years I keep on my desk <em>and</em> in my gym
            bag. It tastes like somewhere, which is rarer than it sounds.”
          </p>
          <footer className="md:col-span-8 md:col-start-3">
            <p className="eyebrow mt-2 text-olive">
              Maja K. — trail runner, Ljubljana
            </p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
