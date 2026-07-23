"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { stats } from "@/lib/data";

/** Odometer counters that spin up when scrolled into view. */
export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-count]");
      if (prefersReducedMotion()) {
        els.forEach((el) => (el.textContent = el.dataset.value ?? ""));
        return;
      }
      els.forEach((el) => {
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: Number(el.dataset.value),
            duration: 2,
            ease: "power3.out",
            snap: { textContent: 1 },
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-t border-line">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-3 border-line py-14 sm:py-20 ${
              i % 2 === 1 ? "border-l pl-8" : ""
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
              i >= 1 ? "lg:border-l lg:pl-10" : ""
            }`}>
            <span className="font-display text-6xl font-extrabold tracking-tighter text-bone sm:text-7xl">
              <span data-count data-value={s.value}>
                0
              </span>
              <span className="text-sky">{s.suffix}</span>
            </span>
            <span className="label-mono">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
