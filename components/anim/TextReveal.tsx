"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** granularity of the reveal */
  split?: "lines" | "words" | "chars";
  delay?: number;
  /** ScrollTrigger start position */
  start?: string;
  duration?: number;
  stagger?: number;
};

/**
 * Masked text reveal — splits text with GSAP SplitText and slides each
 * fragment up from behind an overflow mask when it scrolls into view.
 */
export default function TextReveal({
  children,
  as: Tag = "div",
  className,
  split = "lines",
  delay = 0,
  start = "top 88%",
  duration = 1.2,
  stagger,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const instance = SplitText.create(el, {
        type: split === "lines" ? "lines" : `lines,${split}`,
        mask: "lines",
        linesClass: "st-line",
        autoSplit: true,
        onSplit(self) {
          const targets =
            split === "chars"
              ? self.chars
              : split === "words"
                ? self.words
                : self.lines;
          return gsap.from(targets, {
            yPercent: 115,
            duration,
            ease: "power4.out",
            delay,
            stagger:
              stagger ?? (split === "chars" ? 0.016 : split === "words" ? 0.04 : 0.1),
            scrollTrigger: { trigger: el, start, once: true },
          });
        },
      });

      return () => instance.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
