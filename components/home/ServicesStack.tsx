"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import { services } from "@/lib/data";

/**
 * Sticky deck: cards stack on top of one another; the covered card
 * scales back and dims as the next one slides in.
 */
export default function ServicesStack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.93,
          filter: "brightness(0.55)",
          transformOrigin: "center top",
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top top+=120",
            scrub: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="container-x py-24 sm:py-36">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <div>
          <FadeIn>
            <span className="label-mono">02 — Capabilities</span>
          </FadeIn>
          <TextReveal
            as="h2"
            className="mt-6 font-display text-5xl font-bold tracking-tighter sm:text-7xl">
            What we <em className="font-serif font-normal italic text-sky">do</em>
          </TextReveal>
        </div>
        <FadeIn delay={0.2}>
          <Link
            href="/services"
            className="link-sweep font-mono text-[12px] uppercase tracking-[0.25em] text-bone/60 hover:text-bone">
            All capabilities
          </Link>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-6">
        {services.map((s, i) => (
          <div
            key={s.index}
            data-stack-card
            style={{ top: `${96 + i * 10}px` }}
            className="sticky flex min-h-[24rem] flex-col justify-between rounded-3xl border border-line bg-coal p-8 will-change-transform sm:p-12">
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="font-mono text-xs text-sky">{s.index}</span>
                <h3 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  {s.title}
                </h3>
              </div>
              <Link
                href="/services"
                aria-label={`More about ${s.title}`}
                className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-bone/20 transition-colors duration-300 hover:border-sky hover:bg-sky hover:text-void sm:flex">
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-lg leading-relaxed text-bone/60">{s.description}</p>
              <ul className="flex max-w-sm flex-wrap gap-2">
                {s.deliverables.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-bone/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/60">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
