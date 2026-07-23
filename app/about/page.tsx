"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import PageHero from "@/components/site/PageHero";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import Stats from "@/components/home/Stats";
import Team from "@/components/home/Team";

const values = [
  {
    index: "01",
    title: "Craft",
    description:
      "Every pixel and every query gets the same scrutiny. Good enough isn’t.",
  },
  {
    index: "02",
    title: "Candour",
    description:
      "We tell you the honest timeline, not the one that wins the pitch.",
  },
  {
    index: "03",
    title: "Ownership",
    description:
      "Your product is treated like ours — uptime, costs, roadmap and all.",
  },
  {
    index: "04",
    title: "Longevity",
    description:
      "Systems built to outlive trends — and partnerships that last years.",
  },
];

export default function About() {
  const storyRef = useRef<HTMLElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        imgWrap.current!.querySelector("img"),
        { yPercent: -8, scale: 1.15 },
        {
          yPercent: 8,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: imgWrap.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: storyRef },
  );

  return (
    <>
      <PageHero
        label="About us"
        lines={[
          "We are the",
          <span key="mid">
            <em className="font-serif font-normal italic text-sky">product</em>{" "}
            people.
          </span>,
        ]}
        sub="A studio of engineers and designers who’d rather ship one exceptional product than ten forgettable ones."
      />

      <section ref={storyRef} className="container-x pb-24 sm:pb-36">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div
            ref={imgWrap}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:aspect-auto lg:min-h-[34rem]">
            <Image
              src="/about-bg.jpg"
              alt="The Dinstack studio at work"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-80 will-change-transform"
            />
          </div>

          <div className="flex flex-col justify-center gap-8">
            <TextReveal
              as="h2"
              className="font-display text-4xl font-bold tracking-tighter sm:text-5xl">
              Founded in Lagos.{" "}
              <em className="font-serif font-normal italic text-sky">
                Built for everywhere.
              </em>
            </TextReveal>
            <FadeIn staggerChildren className="flex flex-col gap-6">
              <p className="leading-relaxed text-bone/60">
                Dinstack started in 2019 with a simple irritation: too much
                software looked fine in a demo and fell apart in production.
                We set out to build the studio we wished we could hire.
              </p>
              <p className="leading-relaxed text-bone/60">
                Seven years on we’ve shipped 40+ products across e-commerce,
                fintech, health, logistics and AI — for founders on three
                continents. The irritation hasn’t gone anywhere. Neither have
                our standards.
              </p>
              <p className="leading-relaxed text-bone/60">
                We stay deliberately small. Every project gets senior hands,
                short feedback loops and a team that answers its own pager.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="container-x pb-24 sm:pb-36">
        <FadeIn>
          <span className="label-mono">What we stand for</span>
        </FadeIn>
        <FadeIn
          staggerChildren
          stagger={0.12}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.index}
              className="group flex min-h-[15rem] flex-col justify-between rounded-3xl border border-line bg-coal p-8 transition-colors duration-500 hover:border-sky/50">
              <span className="font-mono text-xs text-sky">{v.index}</span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </FadeIn>
      </section>

      <Stats />
      <Team />
    </>
  );
}
