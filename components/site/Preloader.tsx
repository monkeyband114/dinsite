"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useIntro } from "./intro-context";
import { getLenis } from "./SmoothScroll";

/**
 * First-load experience: counter climbs to 100 behind the brand mark,
 * then the curtain lifts and hands off to the hero timeline.
 */
export default function Preloader() {
  const { finish } = useIntro();
  const root = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        finish();
        setGone(true);
        return;
      }

      const html = document.documentElement;
      html.style.overflow = "hidden";
      getLenis()?.stop();

      const release = () => {
        html.style.overflow = "";
        getLenis()?.start();
      };

      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          release();
          setGone(true);
        },
      });

      tl.from(brandRef.current, {
        yPercent: 120,
        duration: 0.7,
        ease: "power4.out",
        delay: 0.1,
      })
        .to(
          progress,
          {
            value: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate() {
              if (counterRef.current)
                counterRef.current.textContent = String(
                  Math.round(progress.value),
                ).padStart(3, "0");
            },
          },
          "<0.1",
        )
        .to(lineRef.current, { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, "<")
        .to([brandRef.current, counterRef.current], {
          yPercent: -120,
          duration: 0.6,
          ease: "power3.in",
        })
        .add(finish, "-=0.1")
        .to(root.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
        });

      return () => {
        release();
      };
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[95] flex flex-col justify-between bg-void px-6 py-8 sm:px-12"
      aria-hidden>
      <noscript>
        <style>{`.preloader{display:none}`}</style>
      </noscript>

      <div className="overflow-hidden self-start">
        <div ref={brandRef} className="font-display text-lg font-bold tracking-tight">
          dinstack<sup className="text-sky">®</sup>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <p className="label-mono max-w-[16rem]">
          Building digital systems — Lagos / Worldwide
        </p>
        <span
          ref={counterRef}
          className="block overflow-hidden font-display text-[18vw] font-extrabold leading-[0.85] tracking-tighter text-bone sm:text-[9rem]">
          000
        </span>
      </div>

      <div
        ref={lineRef}
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-sky"
      />
    </div>
  );
}
