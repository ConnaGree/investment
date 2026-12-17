"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type BridgeVisualProps = {
  eyebrow: string;
  title: string;
  ethiopia: string;
  oregon: string;
  nile: string;
  pacific: string;
};

export function BridgeVisual({
  eyebrow,
  title,
  ethiopia,
  oregon,
  nile,
  pacific,
}: BridgeVisualProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const path = root.querySelector<SVGPathElement>("[data-bridge-path]");
    const nodes = root.querySelectorAll("[data-bridge-node]");
    const labels = root.querySelectorAll("[data-bridge-label]");
    const glow = root.querySelector("[data-bridge-glow]");

    if (!path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    if (reduced) {
      path.style.strokeDashoffset = "0";
      gsap.set([nodes, labels, glow], { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([nodes, labels], { autoAlpha: 0, y: 16 });
      gsap.set(glow, { autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
          once: true,
        },
      });

      tl.to(nodes, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      })
        .to(
          path,
          {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: "power2.inOut",
          },
          0.15,
        )
        .to(
          glow,
          {
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          0.9,
        )
        .to(
          labels,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.55,
        );

      gsap.to(glow, {
        x: 18,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="bridge-visual" aria-label={title}>
      <div className="shell bridge-visual__shell">
        <p className="section__eyebrow">{eyebrow}</p>
        <h2 className="section__title bridge-visual__title">{title}</h2>

        <div className="bridge-visual__stage">
          <svg
            className="bridge-visual__svg"
            viewBox="0 0 1000 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bridge-flow" x1="0" y1="0" x2="1000" y2="0">
                <stop offset="0%" stopColor="#1f6b66" />
                <stop offset="55%" stopColor="#163d52" />
                <stop offset="100%" stopColor="#0c2a3a" />
              </linearGradient>
              <filter id="bridge-soft" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ethiopia / Blue Nile node */}
            <g data-bridge-node>
              <circle cx="140" cy="180" r="54" fill="#1f6b66" fillOpacity="0.12" />
              <circle cx="140" cy="180" r="28" fill="#1f6b66" />
              <path
                d="M118 188c8-18 20-30 36-34 4 10 8 22 6 34-10 4-24 6-42 0z"
                fill="#fcfcfc"
                fillOpacity="0.9"
              />
            </g>

            {/* Oregon / Pacific node */}
            <g data-bridge-node>
              <circle cx="860" cy="180" r="54" fill="#0c2a3a" fillOpacity="0.1" />
              <circle cx="860" cy="180" r="28" fill="#0c2a3a" />
              <path
                d="M846 196c6-16 14-28 28-36 2 14 2 28-2 40-8 2-16 2-26-4z"
                fill="#fcfcfc"
                fillOpacity="0.88"
              />
            </g>

            {/* Connecting river / arc */}
            <path
              data-bridge-path
              d="M178 180 C 320 80, 480 280, 620 150 C 700 90, 760 140, 822 180"
              stroke="url(#bridge-flow)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            <circle
              data-bridge-glow
              cx="500"
              cy="170"
              r="10"
              fill="#1f6b66"
              filter="url(#bridge-soft)"
              opacity="0.85"
            />
          </svg>

          <div className="bridge-visual__labels">
            <div className="bridge-visual__label" data-bridge-label>
              <span>{ethiopia}</span>
              <strong>{nile}</strong>
            </div>
            <div className="bridge-visual__label bridge-visual__label--end" data-bridge-label>
              <span>{oregon}</span>
              <strong>{pacific}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
