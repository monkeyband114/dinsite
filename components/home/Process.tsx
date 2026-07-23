"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import { process } from "@/lib/data";

/** Numbered method rows with a scroll-drawn spine. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const spine = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(spine.current, {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: list.current,
          start: "top 72%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="container-x py-24 sm:py-36">
      <FadeIn>
        <span className="label-mono">04 — Method</span>
      </FadeIn>
      <TextReveal
        as="h2"
        className="mt-6 max-w-3xl font-display text-5xl font-bold tracking-tighter sm:text-7xl">
        How we <em className="font-serif font-normal italic text-sky">work</em>
      </TextReveal>

      <div ref={list} className="relative mt-20">
        <div
          aria-hidden
          className="absolute bottom-0 left-0 top-0 hidden w-px bg-bone/10 sm:block"
        />
        <div
          ref={spine}
          aria-hidden
          className="absolute bottom-0 left-0 top-0 hidden w-px bg-sky sm:block"
        />

        {process.map((step) => (
          <FadeIn
            key={step.index}
            className="group grid grid-cols-1 gap-4 border-t border-line py-10 last:border-b sm:grid-cols-[6rem_1fr_1.2fr] sm:gap-10 sm:pl-10">
            <span className="font-mono text-sm text-sky">{step.index}</span>
            <h3 className="font-display text-3xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
              {step.title}
            </h3>
            <p className="max-w-xl leading-relaxed text-bone/60">{step.description}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
