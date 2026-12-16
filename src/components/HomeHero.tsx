"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * Home hero — the line-up.
 * A white stage with the giant Belgiano "NextGen" in Mulberry Wine and four
 * guests standing side by side, one per craft. The page scrolls normally:
 * as it does, the word sinks and fades behind the guests, who drift a
 * little slower than the page as one group (parallax), then the next
 * section arrives. The full one-craft-at-a-time story lives on /services.
 * ========================================================================= */

const GUESTS = [
  { key: "hair", label: "Hair", src: "/images/hero/hair.png", alt: "Guest with soft, glossy brunette waves", w: 826, h: 1100 },
  { key: "skin", label: "Skin & Nails", src: "/images/hero/skin.png", alt: "Guest with luminous skin and blush-pink manicured nails", w: 1108, h: 1100 },
  { key: "bridal", label: "Bridal", src: "/images/hero/bridal.png", alt: "Bride with soft luminous makeup and a sculpted updo", w: 831, h: 1100 },
  { key: "men", label: "Grooming", src: "/images/hero/men.png", alt: "Smiling male guest with a sharp, tailored cut", w: 963, h: 1100 },
];

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export default function HomeHero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLElement>(null);
  /* p = how far the hero has scrolled away, 0 … 1 */
  const [p, setP] = useState(0);

  useEffect(() => {
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el || reduce.matches) return setP(0);
      setP(clamp(-el.getBoundingClientRect().top / el.offsetHeight));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      data-hero
      aria-label="NextGen Salon — hair, skin, bridal and grooming"
      className="relative bg-white h-[100svh] min-h-[600px] overflow-hidden flex flex-col"
    >
      {/* Soft champagne glow behind the line-up */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(70% 55% at 50% 58%, rgba(254,230,212,0.9) 0%, rgba(254,230,212,0.35) 45%, rgba(255,255,255,0) 75%)",
        }}
      />

      {/* Everything drifts a little slower than the page as one block (parallax);
          the giant word sinks further and fades behind the guests. */}
      <div
        className="relative flex-1 min-h-0 flex flex-col will-change-transform [--ph:44vw] [--wo:-0.3] md:[--ph:min(52svh,27vw)] md:[--wo:-0.58]"
        style={{ transform: `translate3d(0, ${p * 14}svh, 0)` }}
      >
        <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center md:justify-end pt-[108px] md:pt-[120px]">
          {/* ---------- Giant word ---------- */}
          <div
            className="pointer-events-none will-change-transform"
            aria-hidden="true"
            style={{
              marginBottom: "calc(var(--ph) * var(--wo))",
              transform: `translate3d(0, ${p * 16}svh, 0) scale(${1 + p * 0.05})`,
              opacity: clamp(1 - p * 2.4),
            }}
          >
            <span
              className="block font-brand-display text-brand-mulberry-wine leading-none whitespace-nowrap select-none hero-rise"
              style={{ fontSize: "min(21vw, 30svh)", letterSpacing: "-0.02em", animationDelay: "100ms" }}
            >
              NextGen
            </span>
          </div>

          {/* ---------- The line-up: four guests, side by side ---------- */}
          <ul className="relative flex items-end justify-center px-2 md:px-8">
            {GUESTS.map((g, i) => (
              <li key={g.key} className="relative flex flex-col items-center -mx-[3.6vw] md:-mx-[1.2vw]" style={{ zIndex: i === 1 || i === 2 ? 2 : 1 }}>
                <div
                  className="relative hero-rise"
                  style={{
                    height: "var(--ph)",
                    aspectRatio: `${g.w} / ${g.h}`,
                    animationDelay: `${250 + i * 110}ms`,
                    maskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                    WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                  }}
                >
                  <Image src={g.src} alt={g.alt} fill priority sizes="(max-width: 768px) 45vw, 26vw" className="object-contain object-bottom" />
                </div>
                <a
                  href="/services"
                  className="relative -mt-3 md:-mt-5 flex items-center gap-2 md:gap-3 font-brand-eyebrow text-[9px] md:text-brand-eyebrow tracking-[0.18em] uppercase text-brand-on-surface-variant hover:text-brand-mulberry-wine transition-colors hero-rise"
                  style={{ animationDelay: `${600 + i * 110}ms` }}
                >
                  <span className="hidden md:block h-px w-5 bg-brand-rose-gold" aria-hidden="true" />
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Tagline + actions ---------- */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-6 md:pt-8 pb-10 md:pb-12">
          <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant hero-rise" style={{ animationDelay: "700ms" }}>
            Luxury Hair &amp; Beauty · Bodakdev
          </span>
          <h1
            className="mt-3 md:mt-4 font-brand-display text-brand-mulberry-wine text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] hero-rise"
            style={{ animationDelay: "820ms" }}
          >
            A premium salon experience,
            <br className="sm:hidden" /> crafted for every you.
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 hero-rise" style={{ animationDelay: "940ms" }}>
            <button
              type="button"
              onClick={onBook}
              className="inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80 transition-colors duration-500 font-brand-label text-brand-label-lg uppercase px-9 py-[18px] cursor-pointer"
            >
              Book a Visit
            </button>
            <a href="/services" className="group inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine">
              <span className="link-line pb-1">Explore our services</span>
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
