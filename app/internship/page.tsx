"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import ApplicationForm from "@/components/ApplicationForm";


const TRACK_TAGS = [
  "Software Development",
  "Full-Stack",
  "System Design",
  "Machine Learning & AI",
  "Cybersecurity",
  "IoT & Embedded Systems",
];

type Course = {
  index: string;
  title: string;
  description: string;
  skills: string[];
  image: string;
};

const COURSES: Course[] = [
  {
    index: "01",
    title: "Introduction to Software Development",
    description:
      "The on-ramp. Programming fundamentals, version control and the habits that separate working code from good code - for interns starting from zero.",
    skills: ["Git", "Logic & Syntax", "Problem Solving", "Clean Code"],
    image: "/intern0.jpg",
  },
  {
    index: "02",
    title: "Full-Stack Software Development",
    description:
      "End to end. Build and ship real interfaces backed by real APIs and databases - the same stack our studio ships to clients.",
    skills: ["React", "Node.js", "REST APIs", "PostgreSQL"],
    image: "/intern1.jpg",
  },
  {
    index: "03",
    title: "System Design",
    description:
      "How big systems stay standing. Architecture trade-offs, scalability patterns and the reasoning behind decisions that outlast a single sprint.",
    skills: ["Architecture", "Scalability", "Databases", "Trade-offs"],
    image: "/intern2.jpg",
  },
  {
    index: "04",
    title: "Machine Learning & Artificial Intelligence",
    description:
      "From data to decisions. Model training, evaluation and deployment - building the ML pipelines that power production products.",
    skills: ["Python", "Model Training", "MLOps", "LLM Integration"],
    image: "/intern3.jpg",
  },
  {
    index: "05",
    title: "Cybersecurity",
    description:
      "Think like an attacker, build like a defender. Core security principles, common vulnerabilities and how to harden real applications.",
    skills: ["Threat Modeling", "Secure Coding", "Auditing", "Networking"],
    image: "/intern4.jpg",
  },
  {
    index: "06",
    title: "IoT & Embedded Systems",
    description:
      "Bring software into the physical world. Build connected devices with microcontrollers, sensors and reliable communication between hardware and the cloud.",
    skills: ["Microcontrollers", "C/C++", "Sensors", "Connectivity"],
    image: "/intern6.jpg",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Apply",
    body: "Tell us which track fits and why. Five minutes, no gatekeeping essays.",
  },
  {
    n: "02",
    title: "Onboard",
    body: "Tools, repo access and your track roadmap — set up in week one.",
  },
  {
    n: "03",
    title: "Learn",
    body: "Structured curriculum paired with a working engineer as mentor.",
  },
  {
    n: "04",
    title: "Build",
    body: "Real tickets on real projects. No toy apps, no busywork.",
  },
  {
    n: "05",
    title: "Ship / Showcase",
    body: "Present what you built to the studio. Strongest work goes live.",
  },
];

const GALLERY = [
  { src: "/cohort.png", alt: "Past cohort working session" },
  { src: "/cohort1.png", alt: "Intern presenting a project" },
  { src: "/cohort2.png", alt: "Pair programming session" },
  { src: "/cohort3.png", alt: "Cohort group photo" },
];

// ---------------------------------------------------------------------------
// Motion variants
// ---------------------------------------------------------------------------

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Container that staggers its children's entrance — used to wrap the
// tracks grid and the gallery grid so cards/images cascade in rather
// than firing all at once.
const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

// Card entrance: rises, fades, and un-scales slightly — more pronounced
// than a plain fade-up so it reads clearly against the light background.
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// Image entrance: soft zoom-out-to-rest, used inside gallery tiles.
const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <p className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-500 mb-4">
      {index} — {label}
    </p>
  );
}

function Marquee() {
  const prefersReduced = useReducedMotion();
  const loop = [...TRACK_TAGS, ...TRACK_TAGS];

  return (
    <div
      className="relative w-full overflow-hidden border-y border-neutral-200 py-4"
      aria-label="Internship tracks"
    >
      <div
        className={`flex w-max gap-8 whitespace-nowrap text-sm font-medium tracking-wide text-neutral-500 ${
          prefersReduced ? "" : "animate-marquee"
        }`}
      >
        {loop.map((tag, i) => (
          <span key={i} className="flex items-center gap-8">
            {tag}
            <span aria-hidden className="text-[var(--accent)]">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function InternshipPage() {
  const [selectedImage, setSelectedImage] = useState<(typeof GALLERY)[number] | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
        setSelectedCourse(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div
      className="font-sans text-neutral-900"
      style={
        {
          // Placeholder tokens — replace with the site's real palette vars.
          ["--bg" as string]: "#F7F6F3",
          ["--accent" as string]: "#2F5DFF",
          backgroundColor: "var(--bg)",
        } as React.CSSProperties
      }
    >
      {/* No local header here — this page inherits the shared header
          (and any global loader) from app/layout.tsx, same as every
          other route on the site. */}

      {/* ---------------------------------------------------------------- */}
      {/* Hero */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-10 pt-20 pb-16 md:pt-28 md:pb-20 max-w-5xl">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-500 mb-6"
        >
          ( Internship program — est. 2026 )
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6"
        >
          Learn by <em className="italic font-serif font-normal">building</em>.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-base md:text-lg text-neutral-600 max-w-xl mb-10"
        >
          Six tracks, one studio. Our internship puts you on real client
          work - software development, ML, security and the systems that
          hold it all together - mentored by the engineers who ship it.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-wrap items-center gap-4"
        >
          <Link
            href="#apply"
            className="inline-flex items-center px-6 py-3 rounded-full bg-neutral-900 text-white text-sm font-medium hover:bg-[var(--accent)] transition-colors"
          >
            Apply now
          </Link>
          <a
            href="#tracks"
            className="inline-flex items-center text-sm font-medium text-neutral-700 hover:text-[var(--accent)] transition-colors underline underline-offset-4 decoration-neutral-300"
          >
            See tracks
          </a>
        </motion.div>
      </section>

      <Marquee />

      {/* ---------------------------------------------------------------- */}
      {/* Tracks */}
      {/* ---------------------------------------------------------------- */}
      <section id="tracks" className="px-6 md:px-10 py-20 md:py-28">
        <SectionEyebrow index="02" label="Tracks" />
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12 max-w-2xl">
          Pick a track, <em className="italic font-serif font-normal">go deep</em>.
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {COURSES.map((course) => (
            <motion.article
              key={course.index}
              variants={cardReveal}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-white overflow-hidden hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.18)]"
            >
              <button
                type="button"
                onClick={() => setSelectedImage({ src: course.image, alt: course.title })}
                className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                aria-label={`View ${course.title} image full screen`}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.15, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </motion.div>
                <span className="absolute top-3 left-3 font-mono text-xs tracking-widest text-neutral-500 bg-white/90 backdrop-blur px-2 py-1 rounded-full">
                  {course.index}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View image
                </span>
              </button>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-lg font-semibold tracking-tight mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-5 flex-1">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {course.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 transition-colors duration-300 group-hover:bg-[var(--accent)]/10 group-hover:text-[var(--accent)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="inline-flex w-fit items-center text-sm font-medium text-neutral-900 transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Learn more
                  <span
                    aria-hidden
                    className="ml-1 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* How it works */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-10 py-20 md:py-28 border-t border-neutral-200">
        <SectionEyebrow index="03" label="How it works" />
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-14 max-w-2xl">
          From application to <em className="italic font-serif font-normal">shipped</em>.
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-5 gap-8"
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.n}
              variants={cardReveal}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group rounded-xl border-t border-neutral-300 px-4 pb-5 pt-5 transition-colors duration-300 hover:border-[var(--accent)] hover:bg-white hover:shadow-[0_16px_30px_-22px_rgba(0,0,0,0.35)]"
            >
              <span className="font-mono text-xs text-neutral-400 transition-colors duration-300 group-hover:text-[var(--accent)]">{step.n}</span>
              <h3 className="mt-2 mb-2 text-base font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Past cohorts gallery */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 md:px-10 py-20 md:py-28 border-t border-neutral-200">
        <SectionEyebrow index="04" label="Past cohorts" />
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12 max-w-2xl">
          Who's been <em className="italic font-serif font-normal">through</em>.
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {GALLERY.map((img) => (
            <motion.button
              type="button"
              key={img.src}
              variants={imageReveal}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              onClick={() => setSelectedImage(img)}
              className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              aria-label={`View ${img.alt} full screen`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 grid place-items-center bg-black/35 font-mono text-xs uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View image
              </span>
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Application */}
      {/* ---------------------------------------------------------------- */}
      <motion.section
        id="apply"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="px-6 md:px-10 py-20 md:py-28 border-t border-neutral-200"
      >
        <SectionEyebrow index="05" label="Apply" />
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12 max-w-2xl">
          Start your <em className="italic font-serif font-normal">Internship</em>.
        </h2>
        <ApplicationForm />
      </motion.section>

      {/* Marquee keyframes — move to tailwind.config.js / globals.css in prod */}
      {selectedImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen image: ${selectedImage.alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 md:p-10"
        >
          <motion.div
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-full w-full"
          >
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-0 top-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900 shadow-lg transition-colors hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {selectedCourse && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedCourse(null)}
          className="fixed inset-0 z-[100] grid overflow-y-auto bg-black/60 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
            className="relative m-auto grid w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] bg-neutral-100 md:aspect-auto md:min-h-[30rem]">
              <Image
                src={selectedCourse.image}
                alt={selectedCourse.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-xs tracking-widest text-neutral-600">
                {selectedCourse.index}
              </span>
            </div>

            <div className="flex min-h-[20rem] flex-col p-7 sm:p-10">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="ml-auto -mt-2 -mr-2 rounded-full px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Close
              </button>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Internship track
              </p>
              <h2 id="course-dialog-title" className="mt-3 text-3xl font-semibold leading-tight tracking-tight">
                {selectedCourse.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {selectedCourse.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedCourse.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">
                    {skill}
                  </span>
                ))}
              </div>
              <Link
                href="#apply"
                onClick={() => setSelectedCourse(null)}
                className="mt-auto inline-flex w-fit items-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Apply for internship
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}

      <style jsx global>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
