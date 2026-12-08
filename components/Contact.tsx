"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";
import { geist } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  email?: string;
  label?: string;
  line1?: string;
  line2?: string;
};

export default function LetsBuildSection({
  email = "ha4541538@gmail.com",
  label = "Contact",
  line1 = "Let\u2019s build",
  line2 = "something together",
}: Props) {
  const root = useRef<HTMLElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el); // only searches inside this section
    const mm = gsap.matchMedia();

    // Animations on web only, so everything is visible on mobile
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(q("[data-word]"), {
          yPercent: 110,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        });
        gsap.from(q("[data-fade]"), {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 60%", once: true },
        });
      },
    );

    return () => mm.revert();
  }, []);

  // Magnetic pull, mouse only
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = emailRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.15,
      y: (e.clientY - (r.top + r.height / 2)) * 0.25,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const onLeave = () =>
    gsap.to(emailRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1,0.4)",
    });

  const words = (text: string) =>
    text.split(" ").map((w, i, all) => (
      <span key={i}>
        <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span data-word className="inline-block">
            {w}
          </span>
        </span>
        {i < all.length - 1 && " "}
      </span>
    ));

  return (
    <section
      ref={root}
      id="contact"
      className={`${geist.className} relative flex min-h-[80svh] w-full scroll-mt-20 items-center overflow-hidden bg-[linear-gradient(135deg,#fbf8d9_0%,#fffef6_50%,#ffffff_100%)] px-4 py-16 md:min-h-screen md:px-6 md:py-28`}
    >
      <div className="w-full">
        <p
          data-fade
          className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-slate-500 md:mb-10"
        >
          {label}
        </p>

        <h2 className="text-[clamp(2.75rem,10vw,9rem)] font-semibold leading-[0.95] tracking-tighter">
          <span className="block text-slate-900">{words(line1)}</span>
          <span className="block text-slate-400">
            {words(line2)}
            <span className="text-indigo-700">.</span>
          </span>
        </h2>

        <div data-fade className="mt-10 md:mt-16">
          <a
            ref={emailRef}
            href={`mailto:${email}`}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 sm:inline-flex sm:w-auto sm:text-lg"
          >
            <Mail className="size-5 shrink-0" aria-hidden />
            <span className="min-w-0 break-all">{email}</span>
            <ArrowUpRight className="size-5 shrink-0" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
