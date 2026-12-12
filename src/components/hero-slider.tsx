"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL = 3000;

const slides = [
  {
    src: "/images/hero/web-app.jpg",
    tag: "Web Applications",
    title: "Custom dashboards, portals & SaaS platforms",
    text: "Web software built around the way your business works.",
    dot: "bg-brand-red",
  },
  {
    src: "/images/hero/mobile-app.jpg",
    tag: "Mobile Apps",
    title: "iOS & Android apps your customers love",
    text: "Fast, polished apps connected to your business system.",
    dot: "bg-brand-purple",
  },
  {
    src: "/images/hero/business-software.jpg",
    tag: "Business Software",
    title: "POS, inventory, ERP & management systems",
    text: "Ready-made software you can start using quickly.",
    dot: "bg-brand-green",
  },
  {
    src: "/images/hero/team.jpg",
    tag: "One Team",
    title: "From idea to launch — and beyond",
    text: "Design, development, deployment and long-term support.",
    dot: "bg-brand-red",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  function goTo(next: number) {
    const n = (next + slides.length) % slides.length;
    if (n === index) return;
    setPrev(index);
    setIndex(n);
  }

  // Advance every INTERVAL ms; restarting the timer whenever the slide changes
  // keeps manual navigation and the zoom/progress animations in sync.
  useEffect(() => {
    const id = setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % slides.length);
    }, INTERVAL);
    return () => clearTimeout(id);
  }, [index]);

  const current = slides[index];
  const arrow =
    "absolute top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/80 text-foreground opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:scale-110 hover:bg-white focus-visible:opacity-100 sm:flex";

  return (
    <div
      className="group relative aspect-[10/6] w-full overflow-hidden bg-foreground sm:aspect-[2/1] lg:aspect-[12/5]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our work"
    >
      {slides.map((s, i) => {
        const isActive = i === index;
        const isPrev = i === prev;
        return (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <div
              className={`relative h-full w-full will-change-transform ${
                isActive ? "motion-safe:animate-hero-zoom" : isPrev ? "motion-safe:scale-105" : ""
              }`}
            >
              <Image
                src={s.src}
                alt={s.title}
                fill
                sizes="100vw"
                quality={90}
                className="object-cover"
                {...(i === 0 ? { preload: true } : {})}
              />
            </div>
          </div>
        );
      })}

      {/* Light shade only behind the caption so the photo stays clear */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-3/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent" aria-hidden />

      {/* Prev / next */}
      <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous slide" className={`${arrow} left-5`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" onClick={() => goTo(index + 1)} aria-label="Next slide" className={`${arrow} right-5`}>
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Caption + indicators */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-6xl items-end justify-between gap-6 px-4 sm:px-6 pb-5 sm:pb-12 md:pb-16">
        <div key={index} className="min-w-0 max-w-2xl text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]">
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-widest backdrop-blur-md sm:text-xs">
            <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />
            {current.tag}
          </p>
          <p className="animate-fade-up mt-2 text-lg font-semibold leading-tight tracking-tight [animation-delay:120ms] sm:mt-4 sm:text-4xl md:text-5xl">
            {current.title}
          </p>
          <p className="animate-fade-up mt-4 hidden text-white/80 [animation-delay:240ms] sm:block sm:text-xl">{current.text}</p>
        </div>
        <div className="flex shrink-0 gap-1.5 pb-1.5 sm:gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}: ${s.tag}`}
              aria-current={i === index}
              className="relative h-1.5 w-5 cursor-pointer overflow-hidden rounded-full bg-white/30 transition-colors hover:bg-white/50 sm:w-10"
            >
              {i === index && (
                <span key={index} className="absolute inset-y-0 left-0 rounded-full bg-white motion-safe:animate-progress motion-reduce:w-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
