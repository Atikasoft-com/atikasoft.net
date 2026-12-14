"use client";

import { useEffect, useRef } from "react";

/** Points along the flow (0 = start, 1 = end): where dots gather, and where the lines close again. */
const PINCH = 0.56;
const CLOSE = 0.96;
const LANES = 13;

type Dot = {
  /** Position along the flow, 0..1 */
  at: number;
  speed: number;
  /** Line it follows once gathered, -1..1 */
  lane: number;
  /** Where it floats while scattered, about -1..1 */
  stray: number;
  phase: number;
};

function makeDots(count: number): Dot[] {
  return Array.from({ length: count }, () => ({
    at: Math.random(),
    speed: 0.018 + Math.random() * 0.016,
    lane: (Math.floor(Math.random() * LANES) / (LANES - 1)) * 2 - 1,
    stray: (Math.random() + Math.random() + Math.random() - 1.5) * 1.1,
    phase: Math.random() * Math.PI * 2,
  }));
}

/**
 * Drifting dots that gather from a loose cloud into ordered lines, drawn on a
 * canvas pinned to the viewport while its parent scrolls past. Flows left to
 * right on wide screens and top to bottom on phones. Dots near the mouse light
 * up. Reduced-motion users get a still picture.
 *
 * Place inside a `relative isolate` parent.
 */
export function ParticleFlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const color = getComputedStyle(canvas).color;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0, inside: false, strength: 0 };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let time = 0;
    let visible = false;

    function draw(dt: number) {
      if (!ctx || !width || !height) return;
      time += dt;
      mouse.strength += ((mouse.inside ? 1 : 0) - mouse.strength) * Math.min(1, dt * 4);

      const vertical = width < 768;
      const length = vertical ? height : width;
      const across = vertical ? width : height;
      const cloud = across * 0.62;
      const bulb = Math.min(across * 0.4, length * 0.2);
      const size = vertical ? 1.1 : 1.4 * Math.max(1, width / 1536);
      const reach = Math.min(width, height) * 0.24;

      const loose = new Path2D();
      const ordered = new Path2D();
      const lit = new Path2D();

      for (const dot of dots) {
        dot.at = (dot.at + dot.speed * dt) % 1;
        const wobble = Math.sin(time * 0.7 + dot.phase);
        let offset: number;
        let path = loose;

        if (dot.at < PINCH) {
          const away = 1 - dot.at / PINCH;
          const mix = away ** 0.7;
          offset = cloud * away ** 0.85 * (dot.lane * (1 - mix) + (dot.stray + wobble * 0.08) * mix);
        } else if (dot.at < CLOSE) {
          const open = Math.sin((Math.PI * (dot.at - PINCH)) / (CLOSE - PINCH));
          offset = bulb * open * dot.lane + wobble * (0.6 + open);
          path = ordered;
        } else {
          const past = (dot.at - CLOSE) / (1 - CLOSE);
          offset = (dot.stray * 2 + wobble) * (1 + 10 * past * past);
        }

        const main = dot.at * length;
        const x = vertical ? across / 2 + offset : main;
        const y = vertical ? main : across / 2 + offset;

        let radius = size;
        if (mouse.strength > 0.01) {
          const near = mouse.strength * Math.exp(-((x - mouse.x) ** 2 + (y - mouse.y) ** 2) / reach ** 2);
          if (near > 0.2) path = lit;
          radius += near * 0.8;
        }
        path.moveTo(x + radius, y);
        path.arc(x, y, radius, 0, Math.PI * 2);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.3;
      ctx.fill(loose);
      ctx.globalAlpha = 0.42;
      ctx.fill(ordered);
      ctx.globalAlpha = 0.5;
      ctx.fill(lit);
    }

    function frame(now: number) {
      draw(Math.min(0.05, (now - last) / 1000));
      last = now;
      raf = requestAnimationFrame(frame);
    }

    /** Runs only while on screen; reduced motion draws one still frame instead. */
    function sync() {
      cancelAnimationFrame(raf);
      if (!visible) return;
      if (motion.matches) {
        mouse.strength = 0;
        mouse.inside = false;
        draw(0);
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      // At most 4 million pixels, so very large screens stay smooth
      const ratio = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(4e6 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 768 ? 900 : 2400;
      if (dots.length !== count) dots = makeDots(count);
      draw(0);
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    // The canvas sits behind the content, so the mouse is followed on the window.
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !visible || !canvas) return;
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      mouse.inside = mouse.y >= 0 && mouse.y <= box.height;
    }
    function onLeave() {
      mouse.inside = false;
    }

    resize.observe(canvas);
    onScreen.observe(canvas);
    motion.addEventListener("change", sync);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      onScreen.disconnect();
      motion.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-clip" aria-hidden>
      <canvas
        ref={ref}
        className="sticky top-14 block h-[calc(100svh-3.5rem)] w-full text-brand-purple"
      />
    </div>
  );
}
