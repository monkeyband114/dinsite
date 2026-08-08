"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Custom cursor: a blend-mode dot that scales over interactive elements
 * and expands into a labelled bubble over [data-cursor-label] targets.
 * Desktop (fine pointer) only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion())
      return;

    const dot = dotRef.current;
    const bubble = bubbleRef.current;
    if (!dot || !bubble) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dot, bubble], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power3.out" });
    const bubX = gsap.quickTo(bubble, "x", { duration: 0.45, ease: "power3.out" });
    const bubY = gsap.quickTo(bubble, "y", { duration: 0.45, ease: "power3.out" });

    let shown = false;
    const onMove = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([dot, bubble], { x: e.clientX, y: e.clientY });
        gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      bubX(e.clientX);
      bubY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element;
      const labelled = target.closest?.("[data-cursor-label]");
      if (labelled) {
        const span = bubble.querySelector("span");
        if (span) span.textContent = labelled.getAttribute("data-cursor-label");
        gsap.to(bubble, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(1.6)" });
        gsap.to(dot, { scale: 0, duration: 0.3 });
        return;
      }
      const interactive = target.closest?.(
        "a, button, [role='button'], input, textarea, [data-cursor]",
      );
      gsap.to(dot, { scale: interactive ? 2.4 : 1, duration: 0.35 });
      gsap.to(bubble, { scale: 0.4, autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[112] h-3 w-3 rounded-full bg-bone opacity-0 mix-blend-difference"
      />
      <div
        ref={bubbleRef}
        className="pointer-events-none invisible fixed left-0 top-0 z-[111] flex h-20 w-20 scale-0 items-center justify-center rounded-full bg-bone text-void opacity-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]" />
      </div>
    </>
  );
}
