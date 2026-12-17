"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createJourneyCanvas } from "@/lib/journey-canvas";

gsap.registerPlugin(ScrollTrigger);

export type JourneyScene = {
  title: string;
  body: string;
};

type JourneyScrollProps = {
  label: string;
  scenes: JourneyScene[];
};

export function JourneyScroll({ label, scenes }: JourneyScrollProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLElement[];
    if (cards.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = createJourneyCanvas({
      root,
      canvas,
      cards,
      reducedMotion: reduced,
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: reduced ? true : 0.65,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          engine.setProgress(self.progress);
        },
        onRefresh: (self) => {
          engine.setProgress(self.progress);
          engine.rebuild();
        },
      });
    }, root);

    const onResize = () => {
      engine.rebuild();
      ScrollTrigger.refresh();
    };

    let resizeTimer = 0;
    const onResizeDebounced = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(onResize, 200);
    };

    window.addEventListener("resize", onResizeDebounced);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResizeDebounced);
      engine.destroy();
      ctx.revert();
    };
  }, [scenes]);

  return (
    <section
      ref={rootRef}
      className="journey"
      aria-label={label}
    >
      <div className="journey__stage">
        <canvas ref={canvasRef} className="journey__canvas" aria-hidden="true" />
        {scenes.map((scene, index) => (
          <article
            key={scene.title}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className="journey__card"
          >
            <h2>{scene.title}</h2>
            <p>{scene.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
