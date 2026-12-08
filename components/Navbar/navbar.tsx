"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { geist } from "@/lib/fonts";

const NAME = "Harsh";
const NAV = ["About", "Skills", "Work", "Experience", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the link of the section in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((item) => {
      const el = document.getElementById(item.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // close the mobile menu with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const link = (item: string, size: string) => {
    const id = item.toLowerCase();
    return (
      <a
        key={item}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "location" : undefined}
        className={`${size} flex items-center rounded-full px-4 text-sm transition-colors ${
          active === id
            ? "bg-slate-950 font-medium text-white"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {item}
      </a>
    );
  };

  return (
    <div className={geist.className}>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-indigo-700"
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="flex w-full items-center justify-between px-4 py-3 md:px-6 md:py-4">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={`${NAME}, back to top`}
            className="pointer-events-auto flex items-center gap-3"
          >
            <span
              className={`grid size-11 place-items-center rounded-full text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? "bg-slate-950 text-white shadow-lg"
                  : "border border-slate-300 text-slate-800"
              }`}
            >
              {NAME[0]}
            </span>
            <span
              className={`text-sm font-medium text-slate-900 transition-opacity duration-300 ${
                scrolled ? "opacity-0" : "opacity-100"
              }`}
            >
              {NAME}
            </span>
          </a>

          <nav
            className={`pointer-events-auto hidden items-center gap-1 rounded-full border p-1.5 transition-all duration-300 md:flex ${
              scrolled
                ? "border-slate-200 bg-white/70 shadow-lg backdrop-blur-xl"
                : "border-transparent"
            }`}
          >
            {NAV.map((item) => link(item, "h-8"))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="pointer-events-auto grid size-11 place-items-center rounded-full border border-slate-300 bg-white/80 text-slate-800 backdrop-blur md:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>

        {open && (
          <nav className="pointer-events-auto mx-4 flex max-h-[calc(100svh-5rem)] flex-col gap-1 overflow-y-auto rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur-xl md:hidden">
            {NAV.map((item) => link(item, "min-h-11 shrink-0"))}
          </nav>
        )}
      </header>
    </div>
  );
}
