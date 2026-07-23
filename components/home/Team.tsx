"use client";

import Image from "next/image";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import { team } from "@/lib/data";

export default function Team() {
  return (
    <section className="container-x py-24 sm:py-36">
      <FadeIn>
        <span className="label-mono">05 — The team</span>
      </FadeIn>
      <TextReveal
        as="h2"
        className="mt-6 font-display text-5xl font-bold tracking-tighter sm:text-7xl">
        The people who{" "}
        <em className="font-serif font-normal italic text-sky">build</em>
      </TextReveal>

      <FadeIn
        staggerChildren
        stagger={0.15}
        className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member) => (
          <figure key={member.name} className="group">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-20" />
            </div>
            <figcaption className="mt-5">
              <h3 className="font-display text-2xl font-bold tracking-tight">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-bone/60">{member.role}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-bone/40">
                {member.skills}
              </p>
            </figcaption>
          </figure>
        ))}
      </FadeIn>
    </section>
  );
}
