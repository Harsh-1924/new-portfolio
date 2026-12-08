"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Download,
  RotateCw,
} from "lucide-react";
import { geist } from "@/lib/fonts";

/* ---- Edit your details here ---- */
const NAME = "Harsh";
const FULL_NAME = "HARSH AGARWAL";
const ROLE = "Full-Stack Engineer";
const BIO =
  "Full-stack engineer delivering production client websites and web apps with React, Next.js, Node.js and Shopify.";
const BIO_2 =
  "I build animation-rich, fast interfaces and the APIs behind them, work directly with clients, and use AI-assisted tools to ship faster.";
const FACTS = [
  { label: "Based in", value: "Uttarakhand, India" },
  { label: "Relocation", value: "Open to relocate" },
  { label: "Experience", value: "1+ year, incl. internship" },
  { label: "Focus", value: "Full stack · Shopify · Motion" },
];
/* Back of the ID card. Keep it to 2–3 short entries. */
const EXPERIENCE = [
  {
    role: "Forward Deployed Engineer",
    company: "Interactive Studio",
    period: "Sep – Dec 2026",
    note: "Client websites and APIs, from requirements to deployment.",
  },
  {
    role: "SDE Intern",
    company: "Interactive Studio",
    period: "Feb – Aug 2026",
    note: "React components, APIs and animated UI.",
  },
  {
    role: "Junior Software Developer",
    company: "Pisoft Informatics",
    period: "Jan – Jun 2025",
    note: "React dashboard and REST API integration.",
  },
];
const QUOTE = "Idea to launch, owned end to end.";
const LINKS = {
  resume: "/resume.pdf",
  github: "https://github.com/Harsh-1924",
  linkedin: "https://www.linkedin.com/in/harsh50/",
};
/* -------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;
const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition";
const OUTLINE = `${BUTTON} border border-slate-300 bg-white/60 hover:bg-white`;
const FACE =
  "[grid-area:1/1] overflow-hidden rounded-3xl border border-slate-200 shadow-[0_30px_60px_-20px_rgba(30,27,75,0.35)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function IdCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative w-full [perspective:1200px]">
      <div
        className={`grid transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <article aria-hidden={flipped} className={`${FACE} bg-white`}>
          <div className="flex items-center gap-3 bg-indigo-950 px-5 py-4 text-white">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/40 text-xs">
              {NAME[0]}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-wide">DEVELOPER ID</p>
              <p className="text-xs text-white/70">Portfolio · 2026</p>
            </div>
          </div>
          <div className="px-6 py-6 text-center">
            <div className="relative mx-auto h-44 w-36 overflow-hidden rounded-2xl border-4 border-slate-300 bg-slate-100">
              <Image
                src="/harsh.png"
                alt={`${NAME}, portrait`}
                fill
                sizes="144px"
                className="origin-top scale-[1.45] object-cover object-top"
              />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">
              {FULL_NAME}
            </h3>
            <p className="text-sm text-slate-500">{ROLE}</p>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
              <RotateCw className="size-3.5" aria-hidden />
              Hover or tap to flip
            </p>
            <div
              aria-hidden
              className="mt-4 h-8 bg-[repeating-linear-gradient(90deg,#334155_0_2px,transparent_2px_5px,#334155_5px_6px,transparent_6px_10px)] opacity-60"
            />
          </div>
        </article>

        {/* Back */}
        <article
          aria-hidden={!flipped}
          className={`${FACE} bg-indigo-950 p-5 text-left text-white [transform:rotateY(180deg)]`}
        >
          <h3 className="text-lg font-bold">Work experience</h3>
          <ul className="mt-4 space-y-4">
            {EXPERIENCE.map((job) => (
              <li key={job.role} className="border-t border-white/20 pt-4">
                <p className="text-sm font-semibold">{job.role}</p>
                <p className="text-xs text-white/70">
                  {job.company}, {job.period}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  {job.note}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Stays still while the card turns, so hover never flickers */}
      <button
        type="button"
        aria-label={flipped ? "Show front of ID card" : "Show work experience"}
        aria-pressed={flipped}
        className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-indigo-500"
        onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
        onClick={(e) => {
          // Mouse users flip by hovering; touch and keyboard users toggle.
          if (e.detail > 0 && window.matchMedia("(hover: hover)").matches)
            return;
          setFlipped((v) => !v);
        }}
      />
    </div>
  );
}

export default function About() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const push = useTransform(velocity, [-3000, 3000], [16, -16], {
    clamp: true,
  });
  const swing = useSpring(push, { stiffness: 90, damping: 6, mass: 0.8 });

  return (
    <section
      id="about"
      className={`${geist.className} relative isolate w-full overflow-hidden bg-[linear-gradient(135deg,#fbf8d9_0%,#fffef6_50%,#ffffff_100%)] px-4 pb-20 pt-16 text-slate-800 md:px-6 md:pb-28 md:pt-24`}
    >
      <div className="grid gap-12 lg:grid-cols-[1.25fr_0.9fr_0.9fr] lg:items-center lg:gap-16">
        {/* Intro: z-20 keeps the dropping lanyard from covering the buttons */}
        <div className="relative z-20">
          <Reveal>
            <p className="mb-6 flex items-center gap-4 text-xs tracking-[0.2em] text-slate-500 md:mb-8">
              01
              <span className="h-px w-16 bg-slate-300" />
              ABOUT
            </p>
          </Reveal>
          <Reveal>
            <h2 className="text-5xl font-bold tracking-tighter md:text-7xl">
              Hi, I&apos;m <span className="text-slate-500">{NAME}.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:mt-8 md:text-lg">
              {BIO}
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-500">
              {BIO_2}
            </p>
          </Reveal>
          <Reveal
            delay={0.3}
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mt-10"
          >
            <a
              href={LINKS.resume || undefined}
              aria-disabled={!LINKS.resume}
              className={`${BUTTON} col-span-2 bg-indigo-950 text-white hover:bg-indigo-900`}
            >
              Résumé
              <Download className="size-4" aria-hidden />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className={OUTLINE}
            >
              <CodeXml className="size-4" aria-hidden />
              GitHub
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className={OUTLINE}
            >
              <BriefcaseBusiness className="size-4" aria-hidden />
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>

        {/* Lanyard + ID card */}
        <motion.div
          className="relative mx-auto flex w-full max-w-xs flex-col items-center lg:-mt-24 lg:self-start"
          initial={reduce ? false : { y: -220 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 60, damping: 13 }}
        >
          <div
            aria-hidden
            className="flex h-24 w-6 items-end justify-center bg-indigo-950 pb-2 [writing-mode:vertical-rl] lg:-mt-32 lg:h-80"
          >
            <span className="text-[8px] tracking-[0.3em] text-white/70">
              {FULL_NAME}
            </span>
          </div>
          <motion.div
            className="flex w-full flex-col items-center"
            style={{
              rotate: reduce ? 0 : swing,
              transformOrigin: "top center",
            }}
          >
            <div aria-hidden className="h-5 w-4 rounded-b-md bg-stone-300" />
            <IdCard />
          </motion.div>
        </motion.div>

        {/* Quick facts */}
        <div>
          <Reveal delay={0.1}>
            <p className="mb-6 text-xs tracking-[0.2em] text-slate-500">
              QUICK FACTS
            </p>
          </Reveal>
          <dl className="border-t border-slate-300/70">
            {FACTS.map((f, i) => (
              <Reveal
                key={f.label}
                delay={0.15 + i * 0.1}
                className="flex items-center justify-between gap-6 border-b border-slate-300/70 py-4 text-sm"
              >
                <dt className="text-slate-500">{f.label}</dt>
                <dd className="text-right font-medium">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.6}>
            <p className="mt-8 text-2xl leading-snug text-slate-600">
              “{QUOTE}”
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
