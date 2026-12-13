"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in ms before the element animates in. */
  delay?: number;
  as?: "div" | "li" | "article";
};

/**
 * Fades and slides its children in the first time they scroll into view.
 * On touch screens, which have no hover, it also marks itself `data-active`
 * while crossing the middle of the viewport so cards can play their highlight.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const arrival = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          arrival.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    arrival.observe(el);

    let focus: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches && el.querySelector(":scope > .card-fx")) {
      focus = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
        rootMargin: "-42% 0px -42% 0px",
      });
      focus.observe(el);
    }
    return () => {
      arrival.disconnect();
      focus?.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      data-shown={shown ? "" : undefined}
      data-active={active ? "" : undefined}
      className={className}
      style={{ "--reveal-delay": `${Math.min(delay, 300)}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
