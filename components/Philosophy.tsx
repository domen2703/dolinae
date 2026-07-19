"use client";

import { useRef } from "react";
import { useReveals } from "@/lib/useReveals";

const LINES = [
  <>We make lemonade the way</>,
  <>
    the valley taught us — <em>slowly</em>,
  </>,
  <>with fruit you could name</>,
  <>
    and honey you could <em>trace</em>.
  </>,
];

export default function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative bg-parchment px-6 py-36 md:px-12 md:py-48 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <p data-reveal className="eyebrow text-amber">
              Our Philosophy
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 className="display text-[clamp(2.1rem,4.6vw,4.4rem)] text-ink">
              {LINES.map((line, i) => (
                <span data-reveal-line key={i}>
                  <span>{line}</span>
                </span>
              ))}
            </h2>
            <div className="mt-16 grid max-w-3xl gap-10 md:grid-cols-2">
              <p data-reveal className="body-copy text-[0.95rem] text-ink/75">
                Nothing in a can of Dolinaé needs an explanation. Lemons,
                pressed the morning they arrive. Orchard fruit from growers we
                visit, not audit. Honey from hives an hour's drive from the
                press.
              </p>
              <p
                data-reveal
                data-reveal-delay="0.12"
                className="body-copy text-[0.95rem] text-ink/75"
              >
                No refined sugar, no concentrates, no colour that didn't come
                from the fruit itself. What's left is simple: lemonade that
                works as hard as you do, and tastes like where it's from.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
