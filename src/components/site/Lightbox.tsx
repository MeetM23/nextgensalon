"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, BrandWhatsapp, HAIRLINE, X, useIconPress } from "@/components/icons";
import { whatsapp, type Look } from "./data";
import { BTN_WINE, DISPLAY } from "./ui";

const ROUND =
  "w-12 h-12 shrink-0 rounded-full border border-brand-mulberry-wine/30 text-brand-mulberry-wine flex items-center justify-center hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush transition-colors duration-500 cursor-pointer";

function Step({ dir, onStep }: { dir: -1 | 1; onStep: (dir: -1 | 1) => void }) {
  const [ref, play] = useIconPress();
  const Arrow = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button type="button" aria-label={dir === 1 ? "Next look" : "Previous look"} onClick={() => { onStep(dir); play(); }} className={ROUND}>
      <Arrow ref={ref} className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
    </button>
  );
}

/** Full-screen viewer on a native modal dialog: focus is contained, Escape closes,
 *  arrow keys and swipes move between looks. */
export default function Lightbox({ looks, index, onIndex, onClose }: { looks: Look[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const look = looks[index];
  const many = looks.length > 1;
  const step = (dir: -1 | 1) => onIndex((index + dir + looks.length) % looks.length);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Gallery viewer"
      onClose={onClose}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="site-dialog bg-brand-surface text-brand-mulberry-wine"
    >
      <div className="h-full flex flex-col">
        <div className="shrink-0 flex items-center justify-between px-5 md:px-8 h-[68px]">
          <span className="font-brand-body text-sm text-brand-on-surface-variant tabular-nums">{index + 1} of {looks.length}</span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close viewer" className="p-2.5 -mr-2 hover:text-brand-wine-80 cursor-pointer">
            <X className="w-6 h-6" strokeWidth={HAIRLINE} aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex-1 min-h-0 px-5 md:px-8 touch-pan-y"
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start || !many) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="relative w-full h-full">
            <Image key={look.id} src={look.src} alt={look.alt} fill sizes="100vw" loading="eager" className="fade-swap object-contain" />
          </div>
        </div>

        <div className="shrink-0 px-5 md:px-8 py-5 md:py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p aria-live="polite" className={`${DISPLAY} text-[24px] md:text-[28px] text-center md:text-left`}>{look.title}</p>
          <div className="flex items-center justify-center gap-3">
            {many && <Step dir={-1} onStep={step} />}
            <a
              href={whatsapp(look.categories.includes("interiors") ? "Hello NextGen Salon, I'd like to visit the studio. Could you tell me more?" : `Hello NextGen Salon, I love the "${look.title}" look from your gallery. Could you tell me more?`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN_WINE} px-6 h-12`}
            >
              <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
              {look.categories.includes("interiors") ? "Ask to Visit" : "Enquire"}
            </a>
            {many && <Step dir={1} onStep={step} />}
          </div>
        </div>
      </div>
    </dialog>
  );
}
