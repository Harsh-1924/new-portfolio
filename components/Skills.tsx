"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CodeXml, MousePointerClick } from "lucide-react";
import { FAMILIES, SKILLS, type Family } from "@/lib/skills";
import { geist } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

/* Deep jewel tones, matched to families by their order in FAMILIES */
const ACCENTS = [
  "#4338ca",
  "#0f766e",
  "#9f1239",
  "#a16207",
  "#6b21a8",
  "#1e40af",
];
const accentOf = (f: Family) =>
  ACCENTS[Math.max(0, FAMILIES.indexOf(f)) % ACCENTS.length];

function Logo({ icon, className }: { icon?: string; className: string }) {
  const [failed, setFailed] = useState(false);
  if (!icon || failed) return <CodeXml className={className} aria-hidden />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${icon}`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
}

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [family, setFamily] = useState<Family | null>(null);
  const [selected, setSelected] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el); // only searches inside this section
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(q("[data-heading]"), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
      gsap.from(q("[data-tile]"), {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.02,
        scrollTrigger: {
          trigger: q("[data-grid]")[0],
          start: "top 90%",
          once: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  const active = SKILLS[selected];

  const pickFamily = (f: Family) => {
    const next = family === f ? null : f;
    setFamily(next);
    if (next)
      setSelected(
        Math.max(
          0,
          SKILLS.findIndex((s) => s.family === next),
        ),
      );
  };

  return (
    <section
      id="skills"
      ref={root}
      className={`${geist.className} relative w-full scroll-mt-20 bg-[#faf9f6] px-4 py-16 md:px-6 md:py-28`}
    >
      <p data-heading className="mb-4 text-xs text-slate-500">
        02 &nbsp;/&nbsp; Skills
      </p>
      <h2
        data-heading
        className="text-4xl font-semibold tracking-tighter text-slate-900 md:text-7xl"
      >
        Tools I build with<span className="text-indigo-700">.</span>
      </h2>
      <p
        data-heading
        className="mt-4 max-w-md text-sm leading-relaxed text-slate-500 md:text-base"
      >
        {SKILLS.length} skills. Hover or tap one for a closer look, or pick a
        group to highlight it.
      </p>

      <div data-heading className="mt-8 flex flex-wrap gap-2">
        {FAMILIES.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => pickFamily(f)}
            aria-pressed={family === f}
            className={`flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs transition-colors ${
              family === f
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
            }`}
          >
            <span
              className="size-2 rounded-full"
              style={{ background: accentOf(f) }}
            />
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_minmax(320px,440px)] lg:gap-8">
        {/* Large preview: above the grid on mobile, right side on web */}
        <div className="lg:order-2">
          <div
            aria-live="polite"
            className="flex min-h-64 flex-col items-center justify-center rounded-3xl p-6 text-center text-slate-950 lg:sticky lg:top-24 lg:min-h-[520px]"
          >
            <div className="grid size-32 place-items-center rounded-[2rem] bg-white shadow-2xl lg:size-60 lg:rounded-[3rem]">
              <Logo
                key={active.name}
                icon={active.icon}
                className="size-20 text-slate-900 lg:size-36"
              />
            </div>
            <h3 className="mt-6 text-3xl font-semibold tracking-tight lg:mt-8 lg:text-5xl">
              {active.name}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 lg:text-lg">
              <span
                className="size-2.5 rounded-full ring-1 ring-white/60"
                style={{ background: accentOf(active.family) }}
              />
              {active.family}
            </p>
          </div>
        </div>

        <div>
          <div
            data-grid
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:gap-3 xl:grid-cols-6"
          >
            {SKILLS.map((s, i) => {
              const dimmed = family !== null && s.family !== family;
              const isActive = i === selected;
              return (
                <div key={s.name} data-tile>
                  <button
                    type="button"
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                    aria-pressed={isActive}
                    className={`flex h-28 w-full flex-col items-center justify-center gap-3 rounded-2xl border bg-white px-2 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                      dimmed ? "opacity-30" : ""
                    } ${isActive ? "shadow-lg" : "border-slate-200/80"}`}
                    style={
                      isActive ? { borderColor: accentOf(s.family) } : undefined
                    }
                  >
                    <Logo icon={s.icon} className="size-9 text-slate-700" />
                    <span className="w-full truncate text-center text-xs font-medium text-slate-700">
                      {s.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <MousePointerClick className="size-4" aria-hidden />
            Select a skill to preview it
          </p>
        </div>
      </div>
    </section>
  );
}
