"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  /** seconds for one full loop */
  speed?: number;
  /** react to scroll velocity (speeds up / reverses with scroll) */
  scrollAware?: boolean;
};

/**
 * Infinite marquee. Content is rendered twice and translated -50%;
 * when scrollAware, scroll velocity modulates playback speed & direction.
 */
export default function Marquee({
  children,
  className,
  speed = 22,
  scrollAware = true,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current || prefersReducedMotion()) return;

      const tween = gsap.to(track.current, {
        xPercent: -50,
        duration: speed,
        ease: "none",
        repeat: -1,
      });

      if (!scrollAware) return;

      let current = 1;
      const st = ScrollTrigger.create({
        onUpdate(self) {
          const v = gsap.utils.clamp(-4, 4, self.getVelocity() / 260);
          if (Math.abs(v) > Math.abs(current)) current = v;
        },
      });
      const tick = () => {
        // decay back toward normal speed, keep sign for direction
        current = gsap.utils.interpolate(current, current < 0 ? -1 : 1, 0.06);
        tween.timeScale(current);
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`overflow-hidden whitespace-nowrap ${className ?? ""}`}>
      <div ref={track} className="inline-flex w-max items-center will-change-transform">
        {children}
        {children}
      </div>
    </div>
  );
}
