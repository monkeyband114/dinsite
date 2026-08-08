"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useIntro } from "./intro-context";
import { getLenis } from "./SmoothScroll";
import Magnetic from "@/components/anim/Magnetic";
import { contact } from "@/lib/data";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/internship", label: "Internship" },
  { href: "/contact", label: "Contact" },
];

const MENU_EASE = [0.77, 0, 0.18, 1] as const;

export default function Navbar() {
  const { done } = useIntro();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isLightPage = pathname === "/internship";

  // close the overlay when navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock scroll while the menu is open
  useEffect(() => {
    if (open) getLenis()?.stop();
    else getLenis()?.start();
  }, [open]);

  // entrance after the preloader + hide on scroll down
  useGSAP(
    () => {
      if (!bar.current) return;
      if (done && !prefersReducedMotion()) {
        gsap.fromTo(
          bar.current,
          { y: -32, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power4.out", delay: 0.2 },
        );
      } else if (done) {
        gsap.set(bar.current, { autoAlpha: 1 });
      }

      const showHide = gsap
        .from(bar.current, { yPercent: -110, paused: true, duration: 0.5, ease: "power3.out" })
        .progress(1);

      const st = ScrollTrigger.create({
        start: "top top-=80",
        end: "max",
        onUpdate(self) {
          setScrolled(self.scroll() > 40);
          if (self.direction === -1) showHide.play();
          else showHide.reverse();
        },
      });
      return () => st.kill();
    },
    { dependencies: [done] },
  );

  return (
    <>
      <header
        ref={bar}
        style={{ opacity: 0 }}
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 ${
          isLightPage
            ? "bg-white/95 text-slate-900 backdrop-blur-md"
            : scrolled && !open
              ? "bg-void/70 backdrop-blur-md"
              : "bg-transparent"
        }`}>
        <nav className="container-x flex h-20 items-center justify-between">
          <Link
            href="/"
            className="relative z-[75] font-display text-xl font-bold tracking-tight"
            aria-label="Dinstack home">
            dinstack<sup className="text-sky">®</sup>
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`link-sweep font-mono text-[12px] uppercase tracking-[0.25em] transition-colors ${
                  isLightPage
                    ? "text-slate-900/70 hover:text-slate-900"
                    : "text-bone/70 hover:text-bone"
                }`}>
                {l.label}
              </Link>
            ))}
            <Magnetic>
              <Link
                href="/contact"
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-sky ${
                  isLightPage ? "bg-slate-900 text-white" : "bg-bone text-void"
                }`}>
                Start a project
              </Link>
            </Magnetic>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-[75] flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden">
            <motion.span
              animate={open ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
              className={`block h-[1.5px] w-7 ${isLightPage ? "bg-slate-900" : "bg-bone"}`}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
              className={`block h-[1.5px] w-7 ${isLightPage ? "bg-slate-900" : "bg-bone"}`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: MENU_EASE }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-coal px-6 pb-10 pt-28">
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{
                    y: 0,
                    opacity: 1,
                    transition: { delay: 0.25 + i * 0.07, duration: 0.7, ease: MENU_EASE },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  className="border-b border-line">
                  <Link
                    href={l.href}
                    className="group flex items-baseline gap-4 py-5"
                    onClick={() => setOpen(false)}>
                    <span className="font-mono text-xs text-sky">0{i + 1}</span>
                    <span className="font-display text-5xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-3">
                      {l.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="flex flex-col gap-2">
              <span className="label-mono">New business</span>
              <a href={`mailto:${contact.email}`} className="text-lg text-bone/80">
                {contact.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
