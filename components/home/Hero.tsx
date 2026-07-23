"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useIntro } from "@/components/site/intro-context";
import Magnetic from "@/components/anim/Magnetic";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const { done } = useIntro();

  // scroll parallax + slow aurora drift on the backdrop
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(bg.current, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-blob='a']", {
        xPercent: 14,
        yPercent: 12,
        duration: 10,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to("[data-blob='b']", {
        xPercent: -12,
        yPercent: -14,
        duration: 13,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    },
    { scope: root },
  );

  // entrance choreography, released by the preloader
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) {
        gsap.set([bg.current, ...q("[data-intro],[data-intro-line]")], {
          clearProps: "all",
        });
        return;
      }

      gsap.set(q("[data-intro-line]"), { yPercent: 120 });
      gsap.set(q("[data-intro]"), { autoAlpha: 0, y: 28 });
      gsap.set(bg.current, { scale: 1.25, autoAlpha: 0 });

      if (!done) return;

      gsap
        .timeline()
        .to(bg.current, { scale: 1, autoAlpha: 1, duration: 2.4, ease: "expo.out" })
        .to(
          q("[data-intro-line]"),
          { yPercent: 0, duration: 1.4, ease: "power4.out", stagger: 0.13 },
          0.25,
        )
        .to(
          q("[data-intro]"),
          { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12 },
          0.95,
        );
    },
    { scope: root, dependencies: [done] },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {/* backdrop — animated aurora field over a faint grid */}
      <div ref={bg} className="absolute inset-0 -z-0 will-change-transform">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(233,230,222,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(233,230,222,0.6) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          data-blob="a"
          className="absolute left-[-15%] top-[-25%] h-[65vmax] w-[65vmax] rounded-full opacity-25 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #38bdf8 0%, transparent 62%)",
          }}
        />
        <div
          data-blob="b"
          className="absolute bottom-[-30%] right-[-18%] h-[55vmax] w-[55vmax] rounded-full opacity-20 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #818cf8 0%, transparent 62%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void" />
      </div>

      <div className="container-x relative z-10 pb-8 pt-36">
        <div data-intro className="mb-8 flex items-center justify-between">
          <span className="label-mono">( Software studio — est. 2019 )</span>
          <span className="label-mono hidden sm:block">Lagos ↔ Worldwide</span>
        </div>

        <h1 className="font-display text-[clamp(3.2rem,10vw,10rem)] font-extrabold leading-[0.93] tracking-tighter">
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span data-intro-line className="block">
              Digital products,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span data-intro-line className="block">
              <em className="pr-3 font-serif font-normal italic tracking-tight text-sky">
                beautifully
              </em>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span data-intro-line className="block">
              engineered.
            </span>
          </span>
        </h1>

        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p data-intro className="max-w-md text-base leading-relaxed text-bone/60">
            We take products from first sketch to global scale — commerce
            platforms, fintech rails and machine-learning systems, built with
            obsessive craft.
          </p>
          <div data-intro className="flex items-center gap-6">
            <Magnetic>
              <Link
                href="/contact"
                className="rounded-full bg-bone px-8 py-4 text-sm font-medium text-void transition-colors duration-300 hover:bg-sky">
                Start a project
              </Link>
            </Magnetic>
            <Link
              href="/#work"
              className="link-sweep font-mono text-[12px] uppercase tracking-[0.25em] text-bone/70 hover:text-bone">
              See the work
            </Link>
          </div>
        </div>

        <div
          data-intro
          className="mt-14 flex items-center justify-between border-t border-line pt-5">
          <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-bone/40">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            Scroll to explore
          </span>
          <span className="label-mono hidden sm:block">40+ products shipped</span>
        </div>
      </div>
    </section>
  );
}
