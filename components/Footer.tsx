"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReveals } from "@/lib/useReveals";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  return (
    <footer
      ref={ref}
      className="bg-espresso px-6 pb-10 pt-32 text-cream md:px-12 md:pt-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p data-reveal className="eyebrow mb-6 text-honey">
              Stay close to the valley
            </p>
            <p
              data-reveal
              className="display max-w-[16ch] text-[clamp(1.8rem,3.4vw,3rem)]"
            >
              A short letter, once a season. <em>Nothing more.</em>
            </p>
          </div>
          <div className="flex flex-col gap-10 md:col-span-5 md:col-start-8">
            <nav aria-label="Footer" className="grid grid-cols-2 gap-3">
              {[
                ["Philosophy", "#philosophy"],
                ["Ingredients", "#ingredients"],
                ["Flavours", "#flavours"],
                ["Craft", "#craft"],
                ["Journal", "#"],
                ["Stockists", "#"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  data-reveal
                  className="nav-link w-fit text-[11px] uppercase tracking-eyebrow text-cream/75 hover:text-cream"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div data-reveal className="flex gap-6">
              {["Instagram", "Pinterest"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="nav-link text-[11px] uppercase tracking-eyebrow text-cream/50 hover:text-cream"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal className="mt-28 md:mt-36">
          <Image
            src="/brand/wordmark-cream.png"
            alt="Dolinaé"
            width={1464}
            height={412}
            className="h-auto w-full opacity-95"
          />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-[10px] uppercase tracking-wide2 text-cream/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Dolinaé — pressed in Slovenia</p>
          <p>Natural lemonade that elevates your everyday performance</p>
        </div>
      </div>
    </footer>
  );
}
