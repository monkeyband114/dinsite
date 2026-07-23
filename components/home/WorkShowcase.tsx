"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import { projects, type Project } from "@/lib/data";

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      data-cursor-label="View"
      className="group relative flex h-auto min-h-[26rem] w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-line p-7 sm:min-h-[30rem] sm:p-10 md:h-[68vh] md:w-[42rem] md:max-w-[82vw]"
      style={{
        background: `radial-gradient(120% 90% at 15% 0%, hsl(${p.hue} 90% 60% / 0.18), transparent 55%), radial-gradient(120% 90% at 90% 100%, hsl(${p.hue2} 85% 55% / 0.14), transparent 55%), #0e1013`,
      }}>
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-14 select-none font-display text-[15rem] font-extrabold leading-none text-bone/[0.05] transition-colors duration-700 group-hover:text-bone/[0.1]">
        {p.index}
      </span>

      <div className="relative flex items-center justify-between">
        <span className="label-mono !text-bone/70">{p.category}</span>
        <span className="font-mono text-xs text-bone/40">{p.year}</span>
      </div>

      <div className="relative mt-14">
        <h3 className="font-display text-4xl font-bold tracking-tighter transition-transform duration-700 group-hover:-translate-y-1 sm:text-6xl">
          {p.name}
        </h3>
        <p className="mt-5 max-w-md leading-relaxed text-bone/60">{p.description}</p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {p.stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-bone/15 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/60">
              {t}
            </span>
          ))}
        </div>

        <p className="mt-8 border-t border-line pt-5 font-mono text-xs uppercase tracking-[0.2em] text-sky">
          → {p.result}
        </p>
      </div>
    </article>
  );
}

/**
 * Pinned horizontal gallery — vertical scroll drives the track sideways
 * on desktop; a plain vertical stack on mobile.
 */
export default function WorkShowcase() {
  const root = useRef<HTMLElement>(null);
  const pinArea = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pinArea.current,
            start: "top top",
            end: () => "+=" + dist(),
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate(self) {
              if (bar.current)
                bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="border-t border-line py-24 sm:py-36">
      <div className="container-x mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <FadeIn>
            <span className="label-mono">03 — Selected work</span>
          </FadeIn>
          <TextReveal
            as="h2"
            className="mt-6 font-display text-5xl font-bold tracking-tighter sm:text-7xl">
            Products we’ve{" "}
            <em className="font-serif font-normal italic text-sky">shipped</em>
          </TextReveal>
        </div>
        <FadeIn delay={0.2}>
          <span className="font-mono text-sm text-bone/40">
            ({String(projects.length).padStart(2, "0")})
          </span>
        </FadeIn>
      </div>

      <div ref={pinArea} className="md:flex md:h-screen md:flex-col md:justify-center">
        <div className="overflow-hidden">
          <div
            ref={track}
            className="container-x flex flex-col gap-6 will-change-transform md:w-max md:max-w-none md:flex-row md:gap-10 md:pr-[14vw]">
            {projects.map((p) => (
              <ProjectCard key={p.index} p={p} />
            ))}

            {/* end card */}
            <Link
              href="/contact"
              data-cursor-label="Let’s go"
              className="group relative flex min-h-[16rem] w-full shrink-0 flex-col items-center justify-center gap-6 rounded-3xl border border-dashed border-bone/25 p-10 transition-colors duration-500 hover:border-sky md:h-[68vh] md:w-[30rem]">
              <span className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Your product
                <br />
                <em className="font-serif font-normal italic text-sky">next?</em>
              </span>
              <span className="rounded-full border border-bone/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] transition-colors duration-500 group-hover:border-sky group-hover:bg-sky group-hover:text-void">
                Start a project
              </span>
            </Link>
          </div>
        </div>

        <div className="container-x mt-10 hidden md:block">
          <div className="h-px w-full bg-bone/10">
            <div
              ref={bar}
              className="h-px origin-left scale-x-0 bg-sky will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
