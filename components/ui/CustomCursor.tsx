"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on devices with a real mouse
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    const d = dot.current!;
    const r = ring.current!;
    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let scale = 1;
    let targetScale = 1;
    let id = 0;

    const show = (v: boolean) => {
      d.style.opacity = r.style.opacity = v ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = e.target as Element | null;
      targetScale = el?.closest("a, button, [role='button']") ? 1.8 : 1;
      show(true);
    };
    const onLeave = () => show(false);

    const loop = () => {
      rx += (x - rx) * 0.15; // ring trails behind the dot
      ry += (y - ry) * 0.15;
      scale += (targetScale - scale) * 0.2;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-16 w-16 rounded-full border border-black/10 bg-black/[0.08] opacity-0 transition-opacity duration-200"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2.5 w-2.5 rounded-full bg-black opacity-0 transition-opacity duration-200"
      />
    </>
  );
}
