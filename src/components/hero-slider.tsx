"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const INTERVAL = 3000;

const slides = [
  {
    src: "/images/hero/web-app.svg",
    tag: "Web Applications",
    title: "Custom dashboards, portals & SaaS platforms",
    dot: "bg-brand-red",
  },
  {
    src: "/images/hero/mobile-app.svg",
    tag: "Mobile Apps",
    title: "iOS & Android apps your customers love",
    dot: "bg-brand-purple",
  },
  {
    src: "/images/hero/business-software.svg",
    tag: "Business Software",
    title: "POS, inventory, ERP & management systems",
    dot: "bg-brand-green",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  function goTo(next: number) {
    if (next === index) return;
    setPrev(index);
    setIndex(next);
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

  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-brand-red/15 via-brand-purple/15 to-brand-green/15 blur-2xl" aria-hidden />
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-brand-purple/10"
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
                className={`relative h-full w-full ${
                  isActive ? "motion-safe:animate-hero-zoom" : isPrev ? "motion-safe:scale-105" : ""
                }`}
              >
                <Image
                  src={s.src}
                  alt={`${s.tag} illustration`}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover"
                  {...(i === 0 ? { preload: true } : {})}
                />
              </div>
            </div>
          );
        })}

        {/* Caption */}
        <div className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/60 bg-white/80 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
          <div key={index} className="animate-fade-up">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
              <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />
              {current.tag}
            </p>
            <p className="mt-1 font-semibold tracking-tight sm:text-lg">{current.title}</p>
          </div>
        </div>
      </div>

      {/* Indicators with progress */}
      <div className="mt-5 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show slide ${i + 1}: ${s.tag}`}
            aria-current={i === index}
            className="relative h-1.5 w-10 cursor-pointer overflow-hidden rounded-full bg-foreground/10 transition-colors hover:bg-foreground/20"
          >
            {i === index && (
              <span key={index} className={`absolute inset-y-0 left-0 rounded-full ${s.dot} motion-safe:animate-progress motion-reduce:w-full`} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
