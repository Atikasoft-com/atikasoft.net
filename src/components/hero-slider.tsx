"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero/web-app.jpg",
    tag: "Web Applications",
    title: "Custom dashboards, portals & SaaS platforms",
    dot: "bg-brand-red",
  },
  {
    src: "/images/hero/mobile-app.jpg",
    tag: "Mobile Apps",
    title: "iOS & Android apps your customers love",
    dot: "bg-brand-purple",
  },
  {
    src: "/images/hero/business-software.jpg",
    tag: "Business Software",
    title: "POS, inventory, ERP & management systems",
    dot: "bg-brand-green",
  },
  {
    src: "/images/hero/team.jpg",
    tag: "One Team",
    title: "From idea to launch — and beyond",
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

  // Horizontal swipe on touch screens.
  const touchX = useRef<number | null>(null);
  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
  }

  const current = slides[index];
  const arrow =
    "absolute top-5 z-20 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100 sm:flex";

  return (
    <div
      className="group relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-2xl bg-foreground shadow-2xl shadow-foreground/20"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our work"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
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
                isActive ? "motion-safe:animate-hero-zoom" : isPrev ? "motion-safe:scale-[1.06]" : ""
              }`}
            >
              <Image
                src={s.src}
                alt={s.title}
                fill
                sizes="(min-width: 1152px) 600px, (min-width: 1024px) 52vw, 100vw"
                quality={90}
                className="object-cover"
                {...(i === 0 ? { preload: true } : {})}
              />
            </div>
          </div>
        );
      })}

      {/* Light shade only behind the caption so the photo stays clear */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-3/5 bg-gradient-to-t from-black/85 via-black/45 to-transparent" aria-hidden />

      {/* Prev / next */}
      <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous slide" className={`${arrow} right-16`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" onClick={() => goTo(index + 1)} aria-label="Next slide" className={`${arrow} right-5`}>
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Caption + indicators */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-5 text-white sm:p-7">
        <div key={index}>
          <p className="animate-fade-up flex items-center gap-2 text-sm text-white/85">
            <span className={`h-2 w-2 rounded-full ${current.dot}`} />
            {current.tag}
          </p>
          <p className="animate-fade-up mt-1.5 text-xl font-semibold leading-snug tracking-tight [animation-delay:100ms] sm:text-2xl">
            {current.title}
          </p>
        </div>
        <div className="mt-3 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}: ${s.tag}`}
              aria-current={i === index}
              className="flex h-6 flex-1 cursor-pointer items-center"
            >
              <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/30">
                {/* The bar drives autoplay: the slide advances when it fills, so
                    pausing it (hover, keyboard focus) pauses the carousel, and
                    reduced-motion users get no autoplay. */}
                {i === index && (
                  <span
                    onAnimationEnd={() => goTo(index + 1)}
                    className="absolute inset-0 origin-left rounded-full bg-white motion-safe:animate-progress group-hover:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused]"
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
