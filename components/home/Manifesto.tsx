"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import FadeIn from "@/components/anim/FadeIn";

/**
 * Scroll-scrubbed manifesto — each word brightens as it passes through
 * the reading zone.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const para = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!para.current || prefersReducedMotion()) return;
      const split = SplitText.create(para.current, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            opacity: 0.1,
            ease: "none",
            stagger: 0.04,
            scrollTrigger: {
              trigger: para.current,
              start: "top 78%",
              end: "bottom 45%",
              scrub: true,
            },
          });
        },
      });
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="container-x py-32 sm:py-44">
      <FadeIn>
        <span className="label-mono">01 — The studio</span>
      </FadeIn>
      <p
        ref={para}
        className="mt-10 max-w-5xl font-display text-3xl font-semibold leading-[1.25] tracking-tight sm:text-5xl lg:text-6xl">
        Dinstack is a software studio partnering with ambitious teams
        worldwide. From first sketch to global scale — we design, engineer and
        ship <span className="text-sky">commerce platforms</span>,{" "}
        <span className="text-sky">fintech rails</span> and{" "}
        <span className="text-sky">machine-learning systems</span> with
        obsessive craft.
      </p>
    </section>
  );
}
