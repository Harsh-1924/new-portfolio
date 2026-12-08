"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, CodeXml, Plus } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projects";
import { geist } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

const CHIP_DOTS = [
  "#4338ca",
  "#0f766e",
  "#9f1239",
  "#a16207",
  "#6b21a8",
  "#1e40af",
];
const VISUAL_BOX =
  "relative min-h-[300px] rounded-2xl bg-slate-100 p-5 lg:h-full";

/* ---------- mock visuals ---------- */

function Panel({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className={VISUAL_BOX}>
      <p className="text-xs text-slate-500">{title}</p>
      <ul className="mt-4 space-y-3">
        {rows.map(([label, value]) => (
          <li
            key={label}
            className="flex justify-between gap-4 rounded-xl bg-white p-4 text-sm shadow-sm"
          >
            <span className="text-slate-600">{label}</span>
            <span className="font-semibold text-indigo-700">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const VISUALS: Record<Project["visual"], () => React.ReactElement> = {
  lms: () => (
    <Panel
      title="Learner flow"
      rows={[
        ["Browse courses", "1"],
        ["Admin approves enrollment", "2"],
        ["Watch lessons", "3"],
        ["Track completion", "4"],
      ]}
    />
  ),
  guard: () => (
    <Panel
      title="How traffic is checked"
      rows={[
        ["SDK collects metadata", "1"],
        ["Rule-based detection", "2"],
        ["Isolation Forest", "3"],
        ["Risk score", "0–100"],
      ]}
    />
  ),
};

/* ---------- section ---------- */

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el); // only searches inside this section
    const mm = gsap.matchMedia();
    // Entrance on web only, so nothing is ever hidden on mobile
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(q("[data-heading], [data-panel]"), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        });
      },
    );
    return () => mm.revert();
  }, []);

  const cancel = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };
  const intent = (i: number) => {
    cancel();
    hoverTimer.current = setTimeout(() => setActive(i), 120);
  };

  return (
    <section
      id="work"
      ref={root}
      className={`${geist.className} relative w-full scroll-mt-20 bg-[#faf9f6] px-4 py-16 md:px-6 md:py-28`}
    >
      <p data-heading className="mb-4 text-xs text-slate-500">
        03 &nbsp;/&nbsp; Work
      </p>
      <h2
        data-heading
        className="text-4xl font-semibold tracking-tighter text-slate-900 md:text-7xl"
      >
        Things I&apos;ve built<span className="text-indigo-700">.</span>
      </h2>

      <div
        className="mt-8 flex flex-col gap-4 md:mt-12 lg:h-[600px] lg:flex-row lg:gap-3"
        onMouseLeave={cancel}
      >
        {PROJECTS.map((p, i) => {
          const Visual = VISUALS[p.visual];
          const on = active === i;
          const number = String(i + 1).padStart(2, "0");
          return (
            <article
              key={p.id}
              data-panel
              onMouseEnter={() => intent(i)}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:min-w-0 lg:basis-[88px] lg:transition-[flex-grow] lg:duration-700 motion-reduce:transition-none ${
                on ? "lg:grow" : "lg:grow-0"
              }`}
            >
              {/* Collapsed strip: web only */}
              {!on && (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Open ${p.title}`}
                  className="absolute inset-0 z-10 hidden cursor-pointer flex-col items-center justify-between p-5 lg:flex"
                >
                  <span className="text-xs text-slate-500">{number}</span>
                  <span className="rotate-180 text-lg font-semibold text-slate-900 [writing-mode:vertical-rl]">
                    {p.title}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full bg-slate-950 text-white">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </button>
              )}

              {/* Full content: always visible on mobile */}
              <div
                className={`grid gap-6 p-5 transition-opacity duration-300 lg:absolute lg:inset-0 lg:min-w-[720px] lg:grid-cols-2 lg:overflow-y-auto lg:p-8 ${
                  on
                    ? "lg:visible lg:opacity-100 lg:delay-300"
                    : "lg:invisible lg:opacity-0"
                }`}
              >
                <div className="flex flex-col items-start">
                  <p className="text-xs text-slate-500">
                    {number} &nbsp; {p.tag}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    {p.description}
                  </p>
                  <ul className="mt-5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-indigo-700"
                          aria-hidden
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s, k) => (
                      <span
                        key={s}
                        className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600"
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{
                            background: CHIP_DOTS[k % CHIP_DOTS.length],
                          }}
                        />
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 sm:w-auto lg:mt-auto"
                  >
                    <CodeXml className="size-4" aria-hidden />
                    View on GitHub
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
                <Visual />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
