"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
  /** stagger direct children instead of animating the wrapper */
  staggerChildren?: boolean;
  stagger?: number;
};

/** Scroll-triggered rise-and-fade for blocks of content. */
export default function FadeIn({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 48,
  start = "top 88%",
  staggerChildren = false,
  stagger = 0.12,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const targets = staggerChildren ? Array.from(el.children) : el;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        delay,
        stagger: staggerChildren ? stagger : 0,
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
