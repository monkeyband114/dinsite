"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useIntro } from "./intro-context";

type Props = {
  label: string;
  /** headline lines, each revealed from its own mask */
  lines: ReactNode[];
  sub?: string;
};

/** Shared inner-page hero with preloader-aware masked line reveals. */
export default function PageHero({ label, lines, sub }: Props) {
  const root = useRef<HTMLElement>(null);
  const { done } = useIntro();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;

      gsap.set(q("[data-line]"), { yPercent: 120 });
      gsap.set(q("[data-soft]"), { autoAlpha: 0, y: 24 });
      if (!done) return;

      gsap
        .timeline({ delay: 0.1 })
        .to(q("[data-line]"), {
          yPercent: 0,
          duration: 1.3,
          ease: "power4.out",
          stagger: 0.12,
        })
        .to(
          q("[data-soft]"),
          { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 },
          0.55,
        );
    },
    { scope: root, dependencies: [done] },
  );

  return (
    <section ref={root} className="container-x pb-16 pt-40 sm:pb-24 sm:pt-48">
      <span data-soft className="label-mono block">
        ( {label} )
      </span>
      <h1 className="mt-8 font-display text-[clamp(2.8rem,8.5vw,8rem)] font-extrabold leading-[0.95] tracking-tighter">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span data-line className="block">
              {line}
            </span>
          </span>
        ))}
      </h1>
      {sub && (
        <p data-soft className="mt-10 max-w-xl leading-relaxed text-bone/60">
          {sub}
        </p>
      )}
    </section>
  );
}
