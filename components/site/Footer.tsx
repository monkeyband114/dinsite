"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import Magnetic from "@/components/anim/Magnetic";
import TextReveal from "@/components/anim/TextReveal";
import FadeIn from "@/components/anim/FadeIn";
import { getLenis } from "./SmoothScroll";
import { contact } from "@/lib/data";

const socials = [
  { icon: Github, label: "GitHub" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
];

function LagosClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Lagos",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time} WAT</span>;
}

export default function Footer() {
  const scrollTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-line bg-void">
      <div className="container-x pb-10 pt-24 sm:pt-32">
        <FadeIn>
          <span className="label-mono">Next step</span>
        </FadeIn>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <TextReveal
            as="h2"
            split="words"
            className="max-w-4xl font-display text-[13vw] font-extrabold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
            Have an idea? <em className="font-serif font-normal italic text-sky">Let’s build it.</em>
          </TextReveal>

          <FadeIn delay={0.3} className="shrink-0">
            <Magnetic strength={0.45}>
              <Link
                href="/contact"
                data-cursor-label="Say hi"
                className="flex h-36 w-36 items-center justify-center rounded-full border border-bone/25 text-center font-mono text-[11px] uppercase tracking-[0.25em] transition-colors duration-500 hover:border-sky hover:bg-sky hover:text-void sm:h-44 sm:w-44">
                Start a<br />project
              </Link>
            </Magnetic>
          </FadeIn>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-10 border-t border-line pt-10 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="label-mono">Sitemap</span>
            {[
              ["Home", "/"],
              ["Work", "/#work"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Internship", "/internship"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="link-sweep w-fit text-sm text-bone/70 hover:text-bone">
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="label-mono">Socials</span>
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="link-sweep flex w-fit items-center gap-2 text-sm text-bone/70 hover:text-bone">
                <Icon className="h-3.5 w-3.5" />
                {label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="label-mono">Contact</span>
            <a
              href={`mailto:${contact.email}`}
              className="link-sweep w-fit text-sm text-bone/70 hover:text-bone">
              {contact.email}
            </a>
            <span className="text-sm text-bone/70">{contact.phone}</span>
            <span className="max-w-[16rem] text-sm leading-relaxed text-bone/50">
              {contact.address}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <span className="label-mono">Local time</span>
            <span className="font-mono text-sm text-bone/70">
              <LagosClock />
            </span>
            <span className="text-sm text-bone/50">Lagos, Nigeria</span>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/40">
            © {new Date().getFullYear()} Dinstack® — All rights reserved
          </p>
          <Magnetic>
            <button
              onClick={scrollTop}
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 transition-colors duration-300 hover:border-sky hover:text-sky">
              <ArrowUp className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* oversized watermark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden pb-2 text-center font-display text-[18.5vw] font-extrabold leading-[0.8] tracking-tighter text-bone/[0.04]">
        DINSTACK
      </div>
    </footer>
  );
}
