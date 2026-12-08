"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
import { geist } from "@/lib/fonts";

const NAME = "Harsh";

/* Pick one: "depth" | "zoom" | "split" */
type Variant = "depth" | "zoom" | "split";
const VARIANT: Variant = "depth";

type Range = [number, number];
type Fx = {
  x?: Range;
  y?: Range;
  scale?: Range;
  opacity?: Range;
  end?: number;
};
type Layers = Record<
  "name" | "char" | "lineA" | "lineB" | "intro" | "actions",
  Fx
>;

/* Each range is [value at top of page, value once scrolled `end` of the hero] */
const PRESETS: Record<Variant, Layers> = {
  // Layers drift at different speeds; headline lines slide apart.
  depth: {
    name: { y: [0, -220], scale: [1, 1.15], opacity: [1, 0.3] },
    char: { y: [0, -90], scale: [1, 1.06], opacity: [1, 0], end: 0.95 },
    lineA: { x: [0, -160], opacity: [1, 0], end: 0.7 },
    lineB: { x: [0, 160], opacity: [1, 0], end: 0.7 },
    intro: { y: [0, -60], opacity: [1, 0], end: 0.5 },
    actions: { y: [0, 40], opacity: [1, 0], end: 0.5 },
  },
  // Camera pushes in: name and character zoom toward you.
  zoom: {
    name: { scale: [1, 1.8], opacity: [1, 0], end: 0.8 },
    char: { scale: [1, 1.3], y: [0, 40], opacity: [1, 0], end: 1 },
    lineA: { y: [0, -120], opacity: [1, 0], end: 0.6 },
    lineB: { y: [0, -120], opacity: [1, 0], end: 0.6 },
    intro: { y: [0, -80], opacity: [1, 0], end: 0.45 },
    actions: { y: [0, -80], opacity: [1, 0], end: 0.45 },
  },
  // Curtain: words pull apart sideways while the character rises.
  split: {
    name: { x: [0, -300], opacity: [1, 0], end: 0.9 },
    char: { y: [0, -140], opacity: [1, 0], end: 0.9 },
    lineA: { x: [0, -300], opacity: [1, 0], end: 0.8 },
    lineB: { x: [0, 300], opacity: [1, 0], end: 0.8 },
    intro: { x: [0, -120], opacity: [1, 0], end: 0.5 },
    actions: { x: [0, 120], opacity: [1, 0], end: 0.5 },
  },
};

const STATIC: Layers = {
  name: {},
  char: {},
  lineA: {},
  lineB: {},
  intro: {},
  actions: {},
};

const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

function Layer({
  progress,
  fx,
  tag = "div",
  className,
  hidden,
  children,
}: {
  progress: MotionValue<number>;
  fx: Fx;
  tag?: "div" | "span";
  className?: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  const end = fx.end ?? 1;
  const x = useTransform(progress, [0, end], fx.x ?? [0, 0]);
  const y = useTransform(progress, [0, end], fx.y ?? [0, 0]);
  const scale = useTransform(progress, [0, end], fx.scale ?? [1, 1]);
  const opacity = useTransform(progress, [0, end], fx.opacity ?? [1, 1]);
  const Tag = tag === "span" ? motion.span : motion.div;
  return (
    <Tag
      style={{ x, y, scale, opacity }}
      className={className}
      aria-hidden={hidden}
    >
      {children}
    </Tag>
  );
}

const secondaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/60 px-5 text-sm backdrop-blur transition hover:bg-white";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const isMobile = useIsMobile();
  const preset = reduce ? STATIC : PRESETS[VARIANT];
  // On mobile the text and CTAs sit at the bottom of the hero, so they must
  // stay visible until they scroll off naturally. Only name and image animate.
  const fx = isMobile
    ? { ...STATIC, name: preset.name, char: preset.char }
    : preset;

  return (
    <section
      id="top"
      ref={ref}
      className={`${geist.className} relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[linear-gradient(135deg,#fbf8d9_0%,#fffef6_45%,#ffffff_100%)] text-slate-800 md:min-h-screen`}
    >
      {/* Navbar now lives in components/Navbar.tsx (fixed, outside the hero) */}

      {/* Giant faded name */}
      <Layer
        progress={scrollYProgress}
        fx={fx.name}
        hidden
        className="pointer-events-none absolute inset-x-0 top-24 -z-10 select-none text-center text-[28vw] font-black uppercase leading-none tracking-tighter text-black/[0.045] md:top-[12vh] md:text-[28vw]"
      >
        {NAME}
      </Layer>

      {/* Character: in the flow on mobile (never covers text), absolute on web */}
      <div className="relative mt-20 min-h-[260px] flex-1 md:absolute md:bottom-0 md:left-[62%] md:mt-0 md:h-[82vh] md:min-h-0 md:w-[80vh] md:flex-none md:-translate-x-1/2">
        <Layer
          progress={scrollYProgress}
          fx={fx.char}
          className="absolute inset-0 origin-bottom"
        >
          <Image
            src="/harsh.png"
            alt={`${NAME}, software engineer`}
            fill
            priority
            sizes="(min-width: 768px) 80vh, 100vw"
            className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)]"
          />
        </Layer>
      </div>

      {/* Headline + actions: 16px side padding on mobile, 24px on web */}
      <div className="relative z-10 flex w-full flex-col gap-6 px-4 pb-8 pt-4 md:flex-1 md:flex-row md:items-end md:justify-between md:px-6 md:pb-16 md:pt-24">
        <div>
          <Layer progress={scrollYProgress} fx={fx.intro}>
            <p className="mb-3 text-xs tracking-[0.25em] text-slate-500 md:mb-4">
              {NAME.toUpperCase()}
            </p>
          </Layer>
          <h1 className="text-[clamp(3rem,15vw,5rem)] font-semibold leading-[0.9] tracking-tighter text-slate-700 md:text-[clamp(4rem,9vw,9rem)]">
            <Layer
              progress={scrollYProgress}
              fx={fx.lineA}
              tag="span"
              className="block"
            >
              Software
            </Layer>
            <Layer
              progress={scrollYProgress}
              fx={fx.lineB}
              tag="span"
              className="block"
            >
              Engineer.
            </Layer>
          </h1>
          <Layer progress={scrollYProgress} fx={fx.intro}>
            <p className="mt-4 max-w-sm text-sm text-slate-500 md:mt-5 md:text-base">
              Turning ideas into purposeful digital products, from concept to
              launch.
            </p>
          </Layer>
        </div>

        <Layer progress={scrollYProgress} fx={fx.actions}>
          <div className="flex w-full flex-col gap-3 md:w-auto md:items-end">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-indigo-950 px-6 text-sm font-medium text-white transition hover:bg-indigo-900"
            >
              Explore work
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <div className="grid grid-cols-2 gap-3 md:flex">
              <a href="#contact" className={secondaryButton}>
                <MessageCircle className="size-4" aria-hidden />
                Let&apos;s talk
              </a>
              <a href="/resume.pdf" className={secondaryButton}>
                Resume
                <Download className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </Layer>
      </div>
    </section>
  );
}
