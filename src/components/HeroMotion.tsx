"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type HeroMotionProps = {
  children: ReactNode;
};

export function HeroMotion({ children }: HeroMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = root.querySelectorAll("[data-hero-item]");

    if (reduced) {
      gsap.set(items, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        {
          autoAlpha: 0,
          y: 42,
          filter: "blur(8px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.12,
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="hero-motion">
      {children}
    </div>
  );
}
