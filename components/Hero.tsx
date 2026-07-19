"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useFilm } from "./FilmProvider";
import MagneticButton from "./MagneticButton";

/**
 * The film is one continuous 22-second sequence (three scenes joined with
 * invisible dissolves, encoded all-intra so every frame is a keyframe).
 * Scroll position maps to film time; a gentle lerp on top of Lenis gives
 * the scrub the damped, weighted feel of a camera dolly.
 */

const CHAPTERS = [
  { label: "The Valley", at: 0.02 },
  { label: "Strawberry", at: 0.45 },
  { label: "Nectarine", at: 0.8 },
];

// [fadeIn start, hold, fadeOut end] as film progress
const TITLES: { text: string; sub: string; win: [number, number] }[] = [
  {
    text: "Slovenian cherries. Wild honey.",
    sub: "Strawberry Lemonade",
    win: [0.4, 0.62],
  },
  {
    text: "Picked at golden hour.",
    sub: "Nectarine Lemonade",
    win: [0.74, 0.95],
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { url, ready } = useFilm();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ready || !url) return;
    const video = videoRef.current!;
    video.src = url;
    video.load();

    if (reduced) {
      video.loop = true;
      video.play().catch(() => {});
      return;
    }

    const section = sectionRef.current!;
    let target = 0;
    let current = 0;

    const onMeta = () => {
      // Paint the first frame immediately.
      video.currentTime = 0.001;
    };
    video.addEventListener("loadedmetadata", onMeta);

    const ctx = gsap.context(() => {
      // Scroll → film time
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          target = self.progress;
        },
      });

      // Hero copy recedes as the film begins to move.
      gsap.to([copyRef.current, "[data-hint]"], {
        autoAlpha: 0,
        y: -48,
        filter: "blur(10px)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=55%",
          scrub: true,
        },
      });
    }, section);

    // Damped scrub + progress-mapped chapter titles, all on one ticker.
    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0004) current = target;

      const d = video.duration;
      if (d && isFinite(d)) {
        const t = current * (d - 0.05);
        if (Math.abs(video.currentTime - t) > 1 / 240) {
          video.currentTime = t;
        }
      }

      // Chapter rail
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${current})`;
      }
      chapterRefs.current.forEach((el, i) => {
        if (!el) return;
        const next = CHAPTERS[i + 1]?.at ?? 1.01;
        const active = current >= CHAPTERS[i].at - 0.02 && current < next;
        el.style.opacity = active ? "1" : "0.38";
        el.style.letterSpacing = active ? "0.34em" : "0.28em";
      });

      // Cinematic titles
      TITLES.forEach((tl, i) => {
        const el = titleRefs.current[i];
        if (!el) return;
        const [a, b] = tl.win;
        const f = 0.055; // fade width
        const o = Math.max(
          0,
          Math.min(1, Math.min((current - a) / f, (b - current) / f))
        );
        el.style.opacity = String(o);
        el.style.filter = `blur(${(1 - o) * 8}px)`;
        el.style.transform = `translateY(${(1 - o) * 18}px)`;
      });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      video.removeEventListener("loadedmetadata", onMeta);
      ctx.revert();
    };
  }, [ready, url, reduced]);

  return (
    <section
      id="film"
      ref={sectionRef}
      aria-label="Dolinaé film"
      className={reduced ? "relative" : "relative h-[480vh]"}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-espresso">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/film/poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Readability gradients — soft, never a panel */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-40"
          style={{
            background:
              "linear-gradient(to bottom, rgba(43,34,20,0.42), transparent)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 95% at 16% 86%, rgba(43,34,20,0.62) 0%, rgba(43,34,20,0.24) 44%, transparent 72%)",
          }}
        />

        {/* Hero copy */}
        <div
          ref={copyRef}
          className="absolute inset-x-0 bottom-0 px-6 pb-24 md:px-12 md:pb-20 lg:px-16"
        >
          <div className="mx-auto max-w-[1600px]">
            <p className="eyebrow mb-6 text-honey">
              100% Natural Performance
            </p>
            <h1 className="display max-w-[9ch] text-cream text-[clamp(2.5rem,6.2vw,5.9rem)]">
              Lemonade that moves <em>with</em> you.
            </h1>
            <p className="body-copy mt-7 max-w-md text-[0.95rem] text-cream/80">
              Real fruit. Wildflower honey. No compromises. Pressed in small
              batches in the valleys of Slovenia — hydration for days that
              ask more of you.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#flavours" variant="primary" breathe>
                Explore Flavours
              </MagneticButton>
              <MagneticButton href="#philosophy" variant="ghost">
                Our Philosophy
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Cinematic chapter titles */}
        {TITLES.map((t, i) => (
          <div
            key={t.sub}
            ref={(el) => {
              titleRefs.current[i] = el;
            }}
            aria-hidden
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-[18vh] px-6 text-center will-change-[opacity,transform,filter]"
          >
            <p className="eyebrow mb-4 text-cream/70">{t.sub}</p>
            <p className="display text-cream text-[clamp(1.8rem,4vw,3.4rem)]">
              <em>{t.text}</em>
            </p>
          </div>
        ))}

        {/* Chapter rail */}
        {!reduced && (
          <div
            aria-hidden
            className="absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-5 md:flex md:flex-col lg:right-10"
          >
            {CHAPTERS.map((c, i) => (
              <span
                key={c.label}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
                className="text-[9px] uppercase tracking-eyebrow text-cream transition-all duration-700"
                style={{
                  writingMode: "vertical-rl",
                  opacity: i === 0 ? 1 : 0.38,
                }}
              >
                {c.label}
              </span>
            ))}
            <div className="relative mt-1 h-24 w-px bg-cream/20">
              <div
                ref={railFillRef}
                className="absolute inset-0 origin-top bg-honey"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
          </div>
        )}

        {/* Scroll hint */}
        {!reduced && (
          <div
            aria-hidden
            data-hint
            className="absolute inset-x-0 bottom-8 hidden flex-col items-center gap-3 md:flex"
          >
            <span className="text-[9px] uppercase tracking-eyebrow text-cream/60">
              Scroll to pour
            </span>
            <span className="scroll-hint-line block h-10 w-px bg-cream/50" />
          </div>
        )}
      </div>
    </section>
  );
}
