"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import FadeIn from "@/components/anim/FadeIn";
import { testimonials } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Auto-rotating testimonial, crossfaded with Motion. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((v) => (v + 1) % testimonials.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];

  return (
    <section className="border-t border-line">
      <div className="container-x py-24 sm:py-36">
        <FadeIn>
          <span className="label-mono">06 — Kind words</span>
        </FadeIn>

        <div className="mt-12 min-h-[16rem] sm:min-h-[14rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.65, ease: EASE }}>
              <p className="max-w-4xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">
                “{t.comment}”
              </p>
              <footer className="mt-10 flex items-center gap-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={52}
                  height={52}
                  className="h-[52px] w-[52px] rounded-full border border-line object-cover"
                />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/50">
                    {t.company}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex gap-3">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${item.name}`}
              className="group flex h-8 items-center">
              <span
                className={`block h-px transition-all duration-500 ${
                  i === index
                    ? "w-14 bg-sky"
                    : "w-8 bg-bone/25 group-hover:bg-bone/60"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
