"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { timeline } from "@/lib/Timeline";
import { geist } from "@/lib/fonts";
import TimelineCard from "./Timeline";

gsap.registerPlugin(ScrollTrigger);

const DASHES =
  "bg-[repeating-linear-gradient(to_bottom,currentColor_0_6px,transparent_6px_12px)]";
const ROW =
  "relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] md:gap-x-10";
const DOT =
  "relative z-10 col-start-1 row-start-1 mt-4 size-3 justify-self-center rounded-full bg-indigo-700 ring-4 ring-[#faf9f6] md:col-start-2 md:mt-9";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el); // only searches inside this section
    const mm = gsap.matchMedia();

    // The line draws on every screen; it never hides content
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        q("[data-line-fill]"),
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-timeline]")[0],
            start: "top 60%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );
    });

    // Entrances on web only, so mobile text and buttons stay visible
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        (q("[data-item]") as HTMLElement[]).forEach((item) => {
          const x = item.dataset.side === "left" ? -64 : 64;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 80%" },
          });

          tl.from(item.querySelector("[data-dot]"), {
            scale: 0,
            duration: 0.4,
            ease: "back.out(2.4)",
          })
            .from(
              item.querySelector("[data-year]"),
              { autoAlpha: 0, y: 40, duration: 0.7 },
              "<0.05",
            )
            .from(
              item.querySelector("[data-card]"),
              { autoAlpha: 0, x, duration: 0.8 },
              "<0.1",
            );

          const count = item.querySelector<HTMLElement>("[data-count]");
          if (count) {
            const target = Number(count.dataset.count);
            const decimals = Number(count.dataset.decimals ?? 0);
            const counter = { v: 0 };
            tl.to(
              counter,
              {
                v: target,
                duration: 1.1,
                onUpdate: () => {
                  count.textContent = counter.v.toFixed(decimals);
                },
              },
              "<0.25",
            );
          }
        });

        gsap.from(q("[data-next] > *"), {
          autoAlpha: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.12,
          scrollTrigger: { trigger: q("[data-next]")[0], start: "top 85%" },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={root}
      className={`${geist.className} relative w-full scroll-mt-20 overflow-hidden bg-[#faf9f6] px-4 py-16 text-slate-900 md:px-6 md:py-28`}
    >
      <header className="mb-12 md:mb-24">
        <p className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-slate-500">
          <span>04</span>
          <span className="h-px w-10 bg-slate-300" />
          <span>Experience</span>
        </p>
        <h2 className="mt-6 text-4xl font-semibold tracking-tighter md:text-7xl">
          Education &amp; experience<span className="text-indigo-700">.</span>
        </h2>
      </header>

      <ol data-timeline className="relative">
        <li
          aria-hidden
          className={`absolute inset-y-0 left-3 w-px -translate-x-1/2 text-slate-300 md:left-1/2 ${DASHES}`}
        />
        <li
          aria-hidden
          data-line-fill
          className={`absolute inset-y-0 left-3 w-px -translate-x-1/2 text-indigo-700 md:left-1/2 ${DASHES}`}
        />

        {timeline.map((entry, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          return (
            <li
              key={entry.id}
              data-item
              data-side={side}
              className={`${ROW} pb-14 md:pb-24`}
            >
              <span data-dot className={DOT} />
              <div
                data-year
                className={`col-start-2 row-start-1 text-5xl font-semibold tracking-tighter md:text-8xl ${
                  side === "left"
                    ? "md:col-start-3"
                    : "md:col-start-1 md:text-right"
                }`}
              >
                {entry.year}
              </div>
              <div
                className={`col-start-2 row-start-2 mt-4 min-w-0 md:row-start-1 md:mt-0 ${
                  side === "left" ? "md:col-start-1" : "md:col-start-3"
                }`}
              >
                <TimelineCard entry={entry} />
              </div>
            </li>
          );
        })}

        <li className={ROW}>
          <span className={DOT} />
          <p className="col-start-2 row-start-1 text-5xl font-semibold tracking-tighter text-slate-400 md:col-start-1 md:text-right md:text-8xl">
            Next
          </p>
          <div
            data-next
            className="col-start-2 row-start-2 mt-4 space-y-4 md:col-start-3 md:row-start-1"
          >
            <h3 className="text-2xl font-semibold tracking-tight">
              Your team?
            </h3>
            <p className="max-w-xs text-sm text-slate-600">
              Open to full-stack roles, and open to relocate.
            </p>
            <a
              href="#contact"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-medium text-white transition hover:bg-slate-800 sm:w-auto"
            >
              Let&apos;s talk
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </li>
      </ol>
    </section>
  );
}
