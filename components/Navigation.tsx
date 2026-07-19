"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#ingredients", label: "Ingredients" },
  { href: "#flavours", label: "Flavours" },
  { href: "#craft", label: "Craft" },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<"film" | "paper">("film");

  useEffect(() => {
    const nav = navRef.current!;
    let lastY = 0;
    let hidden = false;

    // Hide while scrolling down, return while scrolling up.
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY;
      lastY = y;
      if (y < 80) {
        if (hidden) {
          hidden = false;
          gsap.to(nav, { yPercent: 0, duration: 0.8, ease: "power3.out" });
        }
        return;
      }
      if (goingDown && !hidden) {
        hidden = true;
        gsap.to(nav, { yPercent: -130, duration: 0.7, ease: "power3.inOut" });
      } else if (!goingDown && hidden) {
        hidden = false;
        gsap.to(nav, { yPercent: 0, duration: 0.8, ease: "power3.out" });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Swap ink colour once the film gives way to paper.
    const st = ScrollTrigger.create({
      trigger: "#film",
      start: "bottom top+=96",
      onEnter: () => setTheme("paper"),
      onLeaveBack: () => setTheme("film"),
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      st.kill();
    };
  }, []);

  const onFilm = theme === "film";

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-[60] transition-colors duration-700"
    >
      <div
        className={[
          "mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12",
          "backdrop-blur-[6px]",
          onFilm ? "text-cream" : "text-ink",
        ].join(" ")}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 78%, transparent)",
          maskImage: "linear-gradient(to bottom, black 78%, transparent)",
        }}
      >
        <a href="#top" aria-label="Dolinaé — home" className="block">
          <Image
            src={onFilm ? "/brand/wordmark-cream.png" : "/brand/wordmark-dark.png"}
            alt="Dolinaé"
            width={140}
            height={40}
            priority
            className="h-auto w-[104px] md:w-[120px]"
          />
        </a>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-[11px] font-medium uppercase tracking-eyebrow opacity-85 hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#flavours"
          className={[
            "hidden rounded-full px-5 py-2.5 text-[10.5px] font-medium uppercase tracking-eyebrow md:block",
            "transition-all duration-500 ease-luxe",
            onFilm
              ? "bg-cream/10 text-cream ring-1 ring-cream/30 hover:bg-cream hover:text-espresso"
              : "bg-espresso text-cream hover:bg-amber",
          ].join(" ")}
        >
          Taste Dolinaé
        </a>

        {/* Mobile: quiet single link */}
        <a
          href="#flavours"
          className="text-[10.5px] font-medium uppercase tracking-eyebrow md:hidden"
        >
          Flavours
        </a>
      </div>
    </header>
  );
}
