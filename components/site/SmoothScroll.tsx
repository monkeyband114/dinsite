"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/** The active Lenis instance, if smooth scrolling is running. */
export function getLenis(): Lenis | undefined {
  return (window as { __lenis?: Lenis }).__lenis;
}

function setLenis(instance: Lenis | undefined) {
  (window as { __lenis?: Lenis }).__lenis = instance;
}

/**
 * Drives Lenis smooth scrolling from the GSAP ticker and keeps
 * ScrollTrigger in sync. Renders nothing.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(undefined);
    };
  }, []);

  // reset scroll + recalculate triggers when navigating between pages
  useEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
