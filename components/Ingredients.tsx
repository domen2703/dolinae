"use client";

import { useRef } from "react";
import { useReveals } from "@/lib/useReveals";

const ITEMS = [
  {
    name: "Pressed lemons",
    note: "Cold-pressed within hours of arriving, never from concentrate.",
    fact: "0% concentrate",
  },
  {
    name: "Wildflower honey",
    note: "Our only sweetener, drawn from apiaries in the Vipava valley.",
    fact: "0% refined sugar",
  },
  {
    name: "Orchard fruit",
    note: "Strawberries, cherries and nectarines from growers we know by name.",
    fact: "100% traceable",
  },
  {
    name: "Alpine spring water",
    note: "Soft, mineral-light water filtered through Julian limestone.",
    fact: "1 source only",
  },
];

export default function Ingredients() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  return (
    <section
      id="ingredients"
      ref={ref}
      className="bg-cream px-6 py-32 md:px-12 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="eyebrow mb-6 text-amber">
              Natural Ingredients
            </p>
            <h2
              data-reveal
              className="display max-w-[16ch] text-[clamp(2rem,4vw,3.6rem)] text-ink"
            >
              Four ingredients. <em>Nothing to hide.</em>
            </h2>
          </div>
          <p
            data-reveal
            className="body-copy max-w-xs text-[0.9rem] text-ink/65"
          >
            The full recipe fits on one line of the label — and always will.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <li
              key={item.name}
              data-reveal
              data-reveal-delay={String(i * 0.1)}
              className="hairline-t flex flex-col gap-4 py-10 pr-8 lg:min-h-[16rem]"
            >
              <span className="eyebrow text-olive">{item.fact}</span>
              <h3 className="display text-2xl text-ink">{item.name}</h3>
              <p className="body-copy mt-auto text-[0.88rem] text-ink/65">
                {item.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
