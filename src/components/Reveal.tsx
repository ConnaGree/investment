"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "article" | "li" | "header" | "footer";
  mode?: "fade" | "lift" | "clip";
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 36,
  as: Tag = "div",
  mode = "lift",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(el, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      if (mode === "clip") {
        gsap.fromTo(
          el,
          { autoAlpha: 0, clipPath: "inset(12% 0 12% 0)", y: y * 0.4 },
          {
            autoAlpha: 1,
            clipPath: "inset(0% 0 0% 0)",
            y: 0,
            duration: 1.15,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
        return;
      }

      gsap.fromTo(
        el,
        {
          autoAlpha: 0,
          y: mode === "fade" ? 0 : y,
          scale: mode === "lift" ? 0.985 : 1,
          filter: mode === "lift" ? "blur(6px)" : "none",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.05,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        },
      );
    }, el);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [delay, y, mode]);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
