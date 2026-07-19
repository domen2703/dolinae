"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReveals } from "@/lib/useReveals";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Flavour = {
  id: string;
  eyebrow: string;
  name: [string, string];
  copy: string;
  notes: string[];
  image: string;
  alt: string;
  glow: string; // radial light behind the can
  wash: string; // section background while this spread is in view
};

const FLAVOURS: Flavour[] = [
  {
    id: "strawberry",
    eyebrow: "N° 1 — Strawberry Lemonade",
    name: ["Strawberry,", "warm as late June."],
    copy: "Pressed lemons folded with Slovenian strawberries and sour cherries, rounded with wildflower honey. Bright at first, then soft — like the last hour of sun on a stone terrace.",
    notes: ["Slovenian strawberries", "Sour cherry", "Wildflower honey", "330 ml"],
    image: "/stills/still-strawberry.jpg",
    alt: "Dolinaé Strawberry Lemonade can catching warm ruby light",
    glow: "radial-gradient(60% 55% at 50% 45%, rgba(168,67,75,0.32), transparent 70%)",
    wash: "#F2E1D4",
  },
  {
    id: "nectarine",
    eyebrow: "N° 2 — Nectarine Lemonade",
    name: ["Nectarine,", "at golden hour."],
    copy: "Stone fruit picked ripe and pressed the same week, lifted with lemon and a single spoon of honey. Round, sunlit, quietly sweet — the taste of an orchard slowing down.",
    notes: ["Ripe nectarine", "Pressed lemon", "Wildflower honey", "330 ml"],
    image: "/stills/still-nectarine.jpg",
    alt: "Dolinaé Nectarine Lemonade can glowing in golden light",
    glow: "radial-gradient(60% 55% at 50% 45%, rgba(217,154,61,0.4), transparent 70%)",
    wash: "#F5E8C9",
  },
];

function Spread({ flavour, flip }: { flavour: Flavour; flip: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // The image answers the cursor with a few millimetres of drift.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current!;
    const img = imgRef.current!;
    const toX = gsap.quickTo(img, "x", { duration: 0.9, ease: "power3.out" });
    const toY = gsap.quickTo(img, "y", { duration: 0.9, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      toX(((e.clientX - r.left) / r.width - 0.5) * 16);
      toY(((e.clientY - r.top) / r.height - 0.5) * 12);
    };
    const onLeave = () => {
      toX(0);
      toY(0);
    };
    root.addEventListener("mousemove", onMove);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <div
      ref={rootRef}
      data-wash={flavour.wash}
      className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-24 md:grid-cols-12 md:gap-8 md:px-12 md:py-36 lg:px-16"
    >
      <div
        className={[
          "relative md:col-span-6",
          flip ? "md:order-2 lg:col-start-7" : "",
        ].join(" ")}
      >
        <div
          aria-hidden
          className="absolute -inset-16 -z-10"
          style={{ background: flavour.glow }}
        />
        <div
          data-reveal
          className="group relative overflow-hidden"
          style={{ aspectRatio: "4 / 3.4" }}
        >
          <div ref={imgRef} className="absolute -inset-4">
            <Image
              src={flavour.image}
              alt={flavour.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="scale-[1.06] object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.1]"
            />
          </div>
        </div>
      </div>

      <div
        className={[
          "md:col-span-5",
          flip ? "md:order-1 md:col-start-1" : "md:col-start-8",
        ].join(" ")}
      >
        <p data-reveal className="eyebrow mb-6 text-amber">
          {flavour.eyebrow}
        </p>
        <h3 className="display text-[clamp(2rem,3.8vw,3.4rem)] text-ink">
          <span data-reveal-line>
            <span>{flavour.name[0]}</span>
          </span>
          <span data-reveal-line>
            <span>
              <em>{flavour.name[1]}</em>
            </span>
          </span>
        </h3>
        <p
          data-reveal
          className="body-copy mt-7 max-w-md text-[0.93rem] text-ink/70"
        >
          {flavour.copy}
        </p>
        <ul className="mt-10 max-w-md">
          {flavour.notes.map((n, i) => (
            <li
              key={n}
              data-reveal
              data-reveal-delay={String(i * 0.07)}
              className="hairline-t flex items-baseline justify-between py-3.5 text-[0.8rem]"
            >
              <span className="uppercase tracking-wide2 text-ink/55">
                {i === flavour.notes.length - 1 ? "Format" : "Note"}
              </span>
              <span className="text-ink/85">{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Flavours() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  const reduced = useReducedMotion();

  // The room's light shifts to meet each flavour.
  useEffect(() => {
    if (reduced || !ref.current) return;
    const section = ref.current;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-wash]").forEach((spread) => {
        ScrollTrigger.create({
          trigger: spread,
          start: "top 55%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              gsap.to(section, {
                backgroundColor: spread.dataset.wash,
                duration: 1.4,
                ease: "power2.inOut",
              });
            }
          },
        });
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="flavours"
      ref={ref}
      className="bg-parchment py-16 md:py-24"
      style={{ backgroundColor: "#F3EAD8" }}
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-16">
        <p data-reveal className="eyebrow text-amber">
          Meet the Flavours
        </p>
        <h2
          data-reveal
          className="display mt-6 max-w-[14ch] text-[clamp(2.2rem,4.6vw,4.2rem)] text-ink"
        >
          Two cans. One <em>valley.</em>
        </h2>
      </div>

      {FLAVOURS.map((f, i) => (
        <Spread key={f.id} flavour={f} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
