"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ExpandImageProps = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
};

export function ExpandImage({ src, alt, eyebrow, title, body }: ExpandImageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const caption = captionRef.current;
    if (!section || !frame || !caption) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(caption, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(caption, { opacity: 0, y: 24 });

      // Keep the same 16:10 starting crop on every viewport so the photo
      // does not reframe between phone and desktop.
      const startWidth = () =>
        window.matchMedia("(min-width: 768px)").matches
          ? Math.min(window.innerWidth * 0.72, 640)
          : Math.min(window.innerWidth * 0.88, 420);
      const startHeight = () => startWidth() * (10 / 16);
      const startRadius = () =>
        window.matchMedia("(min-width: 768px)").matches ? 28 : 22;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        frame,
        {
          width: () => startWidth(),
          height: () => startHeight(),
          borderRadius: () => startRadius(),
        },
        {
          width: () => window.innerWidth,
          height: () => window.innerHeight,
          borderRadius: 0,
          ease: "none",
          duration: 1,
        },
      ).to(
        caption,
        {
          opacity: 1,
          y: 0,
          ease: "none",
          duration: 0.35,
        },
        0.55,
      );
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    const t1 = window.setTimeout(refresh, 200);
    const t2 = window.setTimeout(refresh, 800);
    const onResize = () => refresh();
    window.addEventListener("resize", onResize);

    const img = frame.querySelector("img");
    const onLoad = () => refresh();
    if (img && !img.complete) img.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", onResize);
      img?.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="expand-scene" aria-label={title}>
      <div className="expand-scene__sticky">
        <div ref={frameRef} className="expand-scene__frame">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 768px) min(72vw, 640px), min(88vw, 420px)"
            quality={90}
            priority={false}
            className="expand-scene__image"
          />
          <div ref={captionRef} className="expand-scene__caption">
            <p className="expand-scene__eyebrow">{eyebrow}</p>
            <h2 className="expand-scene__title">{title}</h2>
            <p className="expand-scene__body">{body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
