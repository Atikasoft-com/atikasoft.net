"use client";

import Image from "next/image";
import { Fragment, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero/web-app.jpg",
    tag: "Software development company",
    title: "We build web\u00a0&\u00a0mobile apps that move your business forward.",
    text: "Custom web applications, mobile apps and business software, made for the way you work.",
  },
  {
    src: "/images/hero/mobile-app.jpg",
    tag: "Mobile apps",
    title: "iOS\u00a0&\u00a0Android apps your customers love.",
    text: "Fast, polished apps connected to your business system.",
  },
  {
    src: "/images/hero/business-software.jpg",
    tag: "Business software",
    title: "POS, inventory, ERP\u00a0&\u00a0management systems.",
    text: "Ready-made software you can start using quickly.",
  },
  {
    src: "/images/hero/team.jpg",
    tag: "One team",
    title: "From idea to launch, and beyond.",
    text: "Design, development, deployment and long-term support.",
  },
];

const TITLE_MS = 38;
const TEXT_MS = 14;
const TITLE_START = 250;

/**
 * Types its text out one character at a time, in CSS only: the full text is in
 * the page from the start, so lines never re-wrap while typing. Screen readers
 * get the plain sentence.
 */
function Typed({ text, start, speed, caretStays = false }: { text: string; start: number; speed: number; caretStays?: boolean }) {
  const words = text.split(" ");
  const offsets = words.map((_, w) => words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0));
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <Fragment key={w}>
            {w > 0 && " "}
            <span className="inline-block">
              {Array.from(word).map((ch, c) => {
                const n = offsets[w] + c;
                const isLast = n === text.length - 1;
                return (
                  <span
                    key={c}
                    className={`typed-char ${isLast && caretStays ? "typed-last" : ""}`}
                    style={{ "--at": `${start + n * speed}ms`, "--slot": `${speed}ms` } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

const tagClass = "text-sm font-semibold text-white/85";
const titleClass = "mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-balance sm:text-4xl lg:text-5xl";
const textClass = "mt-4 max-w-lg leading-7 text-white/85 sm:text-lg sm:leading-8";

/** Full-screen photo carousel with a typed headline per slide; `children` (the buttons) sits below the text. */
export function HeroSlider({ children }: { children: ReactNode }) {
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
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/35 text-white transition-colors duration-300 hover:bg-white hover:text-foreground";

  return (
    <div
      className="group relative isolate flex min-h-[34rem] w-full touch-pan-y flex-col overflow-hidden bg-foreground text-white"
      style={{ height: "calc(100svh - var(--header-height))" }}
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
            className={`absolute inset-0 ${
              isActive ? `-z-10 ${prev === null ? "" : "motion-safe:animate-slide-in"}` : isPrev ? "-z-20" : "invisible -z-20"
            }`}
            aria-hidden={!isActive}
          >
            <div className={`slide-zoom h-full w-full ${isActive ? (prev === null ? "is-first is-active" : "is-active") : isPrev ? "is-leaving" : ""}`}>
              <Image
                src={s.src}
                alt={s.title}
                fill
                // Photos are 2:1 and cropped to fill, so on narrow screens the height decides the size.
                sizes="(max-width: 767px) 60vh, (max-aspect-ratio: 2/1) 200vh, 100vw"
                quality={90}
                className="object-cover"
                {...(i === 0 ? { preload: true } : {})}
              />
            </div>
          </div>
        );
      })}

      {/* Shade behind the text: from the left on wide screens, all over on phones */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/55 md:to-black/10"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-black/75 to-transparent" aria-hidden />

      <div className="mx-auto flex w-full max-w-6xl 2xl:max-w-7xl flex-1 items-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-xl">
          <div className="grid items-end">
            {/* Invisible copies reserve the tallest slide's height so the buttons stay put */}
            {slides.map((s) => (
              <div key={s.src} className="invisible [grid-area:1/1]" aria-hidden>
                <p className={tagClass}>{s.tag}</p>
                <p className={titleClass}>{s.title}</p>
                <p className={textClass}>{s.text}</p>
              </div>
            ))}
            <div key={index} className="[grid-area:1/1]">
              <p className={`animate-fade-up ${tagClass}`}>{current.tag}</p>
              <h1 className={titleClass}>
                <Typed text={current.title} start={TITLE_START} speed={TITLE_MS} />
              </h1>
              <p className={textClass}>
                <Typed text={current.text} start={TITLE_START + current.title.length * TITLE_MS + 150} speed={TEXT_MS} caretStays />
              </p>
            </div>
          </div>
          {children}
        </div>
      </div>

      {/* Current slide + controls. Hovering here pauses autoplay.
          The right padding keeps them clear of the fixed WhatsApp button. */}
      <div className="group/controls mx-auto flex w-full max-w-6xl 2xl:max-w-7xl items-center gap-6 pb-6 pl-4 pr-[5.5rem] sm:pl-6 sm:pr-24 md:pb-9 min-[85rem]:pr-6">
        <div className="min-w-0 flex-1">
          <div className="flex max-w-xl gap-2">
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
                      className="absolute inset-0 origin-left rounded-full bg-white motion-safe:animate-progress group-hover/controls:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused]"
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous slide" className={arrow}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => goTo(index + 1)} aria-label="Next slide" className={arrow}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
