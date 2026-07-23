"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import FadeIn from "@/components/anim/FadeIn";
import Marquee from "@/components/anim/Marquee";
import Magnetic from "@/components/anim/Magnetic";
import Process from "@/components/home/Process";
import { services } from "@/lib/data";

const technologies = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Node.js",
  "Go",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Kafka",
  "AWS",
  "Azure",
  "Shopify",
  "WordPress",
  "TensorFlow",
];

export default function Services() {
  return (
    <>
      <PageHero
        label="Capabilities"
        lines={[
          "Everything you need",
          <span key="l2">
            to{" "}
            <em className="font-serif font-normal italic text-sky">ship.</em>
          </span>,
        ]}
        sub="Six disciplines, one team. Engage us for a single capability or hand us the whole product."
      />

      <section className="container-x pb-24 sm:pb-32">
        {services.map((s) => (
          <FadeIn
            key={s.index}
            className="group grid grid-cols-1 gap-6 border-t border-line py-12 last:border-b sm:grid-cols-[5rem_1fr] lg:grid-cols-[5rem_1.1fr_1fr_auto] lg:items-start lg:gap-10 lg:py-16">
            <span className="font-mono text-sm text-sky">{s.index}</span>

            <h2 className="font-display text-3xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl">
              {s.title}
            </h2>

            <div>
              <p className="max-w-lg leading-relaxed text-bone/60">
                {s.description}
              </p>
              <ul className="mt-6 flex max-w-md flex-wrap gap-2">
                {s.deliverables.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-bone/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/60">
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <Magnetic className="hidden lg:block">
              <Link
                href="/contact"
                aria-label={`Enquire about ${s.title}`}
                data-cursor-label="Enquire"
                className="flex h-16 w-16 items-center justify-center rounded-full border border-bone/20 transition-colors duration-300 hover:border-sky hover:bg-sky hover:text-void">
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Magnetic>
          </FadeIn>
        ))}
      </section>

      <Marquee className="border-y border-line py-5" speed={30}>
        {technologies.map((t) => (
          <span
            key={t}
            className="mx-7 flex items-center gap-7 font-mono text-sm uppercase tracking-[0.25em] text-bone/50">
            <span aria-hidden className="text-sky">
              ✦
            </span>
            {t}
          </span>
        ))}
      </Marquee>

      <Process />
    </>
  );
}
