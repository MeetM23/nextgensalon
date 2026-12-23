"use client";

import { useEffect, useRef } from "react";

/* A small Wine disc that follows a mouse pointer and names what the thing under
   it does ("View", "Drag"). It only appears over elements marked with
   data-cursor="…", only for a fine pointer, and it never takes pointer events,
   so clicks, focus and keyboard use are untouched. */
export default function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let on = false;

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = on || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      const next = !!target;
      if (next) el.textContent = target.getAttribute("data-cursor");
      if (next && !on) {
        /* arrive under the pointer, not from wherever it was last seen */
        x = tx;
        y = ty;
      }
      on = next;
      el.dataset.on = String(on);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const hide = () => {
      on = false;
      el.dataset.on = "false";
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", hide, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", hide);
      window.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-label font-brand-eyebrow text-[11px] tracking-[0.16em] uppercase" />;
}
