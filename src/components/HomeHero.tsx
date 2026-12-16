"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * Home hero — two stages on one sticky white stage.
 *   stage 0 → the line-up: four guests close together in front of the giant
 *             Belgiano "NextGen", with the tagline below. No labels.
 *   stage 1 → one scroll later the word and tagline fade away and the four
 *             glide into evenly spaced columns, each with its craft, a line
 *             of copy and a link. Then the page scrolls on normally.
 * One wheel notch / swipe / arrow key glides between the stages (same feel
 * as the /services story); a scrollbar drag scrubs it.
 * ========================================================================= */

const GUESTS = [
  {
    key: "hair",
    index: "01",
    title: "Hair Artistry",
    copy: "Precision cuts, dimensional colour and glossy blow-dries, shaped around you.",
    src: "/images/hero/hair.png",
    alt: "Guest with soft, glossy brunette waves",
    ar: 826 / 1100,
  },
  {
    key: "skin",
    index: "02",
    title: "Skin & Nails",
    copy: "Botanical facials for a rested glow, finished with immaculate nail artistry.",
    src: "/images/hero/skin.png",
    alt: "Guest with luminous skin and blush-pink manicured nails",
    ar: 1108 / 1100,
  },
  {
    key: "bridal",
    index: "03",
    title: "Bridal & Occasion",
    copy: "Skin-true HD makeup and sculptural updos that last from vows to the last dance.",
    src: "/images/hero/bridal.png",
    alt: "Bride with soft luminous makeup and a sculpted updo",
    ar: 831 / 1100,
  },
  {
    key: "men",
    index: "04",
    title: "Grooming for Men",
    copy: "Tailored cuts, beard sculpting and hot-towel rituals, unhurried and precise.",
    src: "/images/hero/men.png",
    alt: "Smiling male guest with a sharp, tailored cut",
    ar: 963 / 1100,
  },
];

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const GLIDE_MS = 1100;
const sine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

type Pose = { cx: number; by: number; h: number }; // centre x, bottom y, height (px)
type Slot = { left: number; top: number; width: number };

/* Pixel layout of both stages for a viewport */
function layout(W: number, H: number, band: number) {
  const mobile = W < 1024;
  const a: Pose[] = [];
  const b: Pose[] = [];
  const text: Slot[] = [];
  let za: number[]; // stage-0 stacking order
  let wordTop: number; // top of the word's line box
  let wordLeft: number;
  let wordSize: number;
  let bandPadR = 0; // keeps the desktop actions clear of the floating Enquire button
  let head: number; // top of the stage-1 heading

  if (!mobile) {
    /* stage 0: the word left-aligned and readable on top; the row below it with only
       the heads overlapping the word's baseline; the tagline band underneath */
    const padX = Math.max(48, (W - 1280) / 2 + 48);
    wordSize = Math.min(0.2 * W, 0.25 * H);
    wordTop = 100;
    bandPadR = Math.max(0, 190 - padX);
    wordLeft = padX - 0.03 * wordSize;
    const rowTop = wordTop + 0.62 * wordSize;
    const bottom = H - (band || 200) + 28; // the faded crop line tucks under the text band
    const ph = Math.max(200, Math.min(bottom - rowTop, 0.27 * W));
    const overlap = 0.024 * W;
    const widths = GUESTS.map((g) => ph * g.ar);
    const total = widths.reduce((s, w) => s + w, 0) - overlap * 3;
    let x = (W - total) / 2 + 0.02 * W;
    widths.forEach((w) => {
      a.push({ cx: x + w / 2, by: bottom, h: ph });
      x += w - overlap;
    });
    za = [1, 2, 2, 1];

    /* stage 1: four evenly spaced columns */
    const gap = 40;
    const cw = (W - 2 * padX - 3 * gap) / 4;
    const headingH = 96;
    const textH = 150;
    const hb = Math.min(cw * 0.98, H - 68 - headingH - textH - 64);
    const total1 = headingH + 20 + hb + textH;
    head = 68 + Math.max(12, (H - 68 - total1) / 2);
    const by = head + headingH + 20 + hb;
    GUESTS.forEach((_, k) => {
      const left = padX + k * (cw + gap);
      b.push({ cx: left + cw / 2, by, h: hb });
      text.push({ left, top: by + 4, width: cw });
    });
  } else {
    /* stage 0 (mobile first): one zig-zag row with depth. Hair and Bridal stand in
       front, Skin and Grooming a step higher behind them; the row bleeds to the edges.
       The word sits left-aligned above the heads, the text block below, left-aligned. */
    const raise = 0.2;
    const bandH = band || 260;
    const P = Math.max(130, Math.min(0.58 * W, (H - bandH - 104 - 120) / (1 + raise - 0.15)));
    const frontBottom = H - bandH + 0.15 * P; // faded crop line tucks under the text
    const backBottom = frontBottom - raise * P;
    /* "Next" / "Gen" on two staggered lines, as large as the space above the heads allows */
    wordSize = Math.max(56, Math.min(0.4 * W, (backBottom - P - 104) / 1.66));
    wordTop = backBottom - P - 1.66 * wordSize;
    wordLeft = 20 - 0.03 * wordSize;
    [0.16, 0.42, 0.62, 0.85].forEach((f, i) => a.push({ cx: f * W, by: i % 2 ? backBottom : frontBottom, h: P }));
    za = [3, 1, 3, 2];

    /* stage 1: a 2×2 grid */
    const padX = 24;
    const gap = 16;
    const cw = (W - 2 * padX - gap) / 2;
    const headingH = 64;
    const textH = 56;
    const hb = Math.max(100, Math.min(cw, (H - 68 - headingH - 2 * textH - 3 * gap - 24) / 2));
    const total1 = headingH + gap + 2 * (hb + textH) + gap;
    head = 68 + Math.max(8, (H - 68 - total1) / 2);
    const row1 = head + headingH + gap + hb;
    const row2 = row1 + textH + gap + hb;
    GUESTS.forEach((_, k) => {
      const left = padX + (k % 2) * (cw + gap);
      const by = k < 2 ? row1 : row2;
      b.push({ cx: left + cw / 2, by, h: hb });
      text.push({ left, top: by + 2, width: cw });
    });
  }
  return { mobile, a, b, text, za, wordTop, wordLeft, wordSize, bandPadR, head };
}

export default function HomeHero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(0); // 0 = line-up, 1 = spaced columns
  const [vp, setVp] = useState<{ W: number; H: number } | null>(null);
  const glideRef = useRef<(anchor: number) => void>(() => {});
  /* real height of the stage-0 text band, so the line-up always sits right above it */
  const bandRef = useRef<HTMLDivElement>(null);
  const [band, setBand] = useState(0);
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBand(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* scroll → t, and the viewport size */
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const travel = el.offsetHeight - window.innerHeight;
      const raw = travel > 0 ? clamp(-el.getBoundingClientRect().top / travel) : 0;
      setT(clamp((raw - 0.02) / 0.96)); // linear: the glide already eases
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onResize = () => {
      setVp({ W: window.innerWidth, H: window.innerHeight });
      onScroll();
    };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* One gesture = one stage while the stage is pinned; past stage 1 the page scrolls on */
  useEffect(() => {
    const LAST = 1;
    let animating = false;
    let current = 0;
    let raf = 0;
    let lastWheelT = 0;
    let lastAbs = 0;
    let lastDir = 0;
    let gestureInHero = false;
    let touchY: number | null = null;

    const geometry = () => {
      const el = ref.current!;
      return { top: el.getBoundingClientRect().top + window.scrollY, travel: el.offsetHeight - window.innerHeight };
    };
    const position = () => {
      const { top, travel } = geometry();
      const y = window.scrollY;
      if (y < top - 2 || y > top + travel + 2) return null;
      return clamp((y - top) / travel) * LAST;
    };
    const glide = (anchor: number) => {
      cancelAnimationFrame(raf);
      const { top, travel } = geometry();
      const from = window.scrollY;
      const to = Math.round(top + (travel * anchor) / LAST);
      const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : GLIDE_MS;
      const t0 = performance.now();
      animating = true;
      current = anchor;
      const step = (now: number) => {
        const k = clamp((now - t0) / dur);
        window.scrollTo({ top: from + (to - from) * easeInOut(k), behavior: "instant" });
        if (k < 1) raf = requestAnimationFrame(step);
        else animating = false;
      };
      raf = requestAnimationFrame(step);
    };
    glideRef.current = glide;

    /* true when the gesture was consumed by the hero */
    const stepBy = (dir: 1 | -1) => {
      let target: number;
      if (animating) target = current + dir;
      else {
        const pos = position();
        if (pos === null) return false;
        target = dir > 0 ? Math.floor(pos + 0.05) + 1 : Math.ceil(pos - 0.05) - 1;
      }
      if (target < 0 || target > LAST) return false;
      glide(target);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0) return;
      const now = performance.now();
      const abs = Math.abs(e.deltaY);
      const dir = e.deltaY > 0 ? 1 : -1;
      /* a new gesture: a pause, a change of direction, or a fresh push during an inertia tail */
      const fresh = now - lastWheelT > 180 || dir !== lastDir || (abs > lastAbs * 1.8 && abs > 24);
      lastWheelT = now;
      lastAbs = abs;
      lastDir = dir;
      if (fresh) {
        gestureInHero = stepBy(dir as 1 | -1);
        if (gestureInHero) e.preventDefault();
        return;
      }
      if (gestureInHero) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      const down = ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey;
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      if (stepBy(down ? 1 : -1)) e.preventDefault();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      if (Math.abs(dy) < 8) return;
      const pos = position();
      if (pos === null && !animating) return;
      if (Math.abs(dy) > 28 && stepBy(dy > 0 ? 1 : -1)) {
        e.preventDefault();
        touchY = null;
        return;
      }
      /* hold the page still while the swipe is deciding, unless it is leaving the hero */
      const leaving = pos !== null && ((dy > 0 && pos > LAST - 0.05) || (dy < 0 && pos < 0.05));
      if (!leaving) e.preventDefault();
    };
    const onTouchEnd = () => {
      touchY = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const L = layout(vp?.W ?? 1440, vp?.H ?? 810, band);
  const introOut = sine(clamp(t * 2.2)); // word + tagline leave early
  const textIn = sine(clamp((t - 0.55) / 0.4)); // column copy arrives late

  return (
    <section ref={ref} data-hero aria-label="NextGen Salon — hair, skin, bridal and grooming" className="relative bg-white" style={{ height: "200svh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Soft champagne glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(70% 55% at 50% 58%, rgba(254,230,212,0.9) 0%, rgba(254,230,212,0.35) 45%, rgba(255,255,255,0) 75%)",
          }}
        />

        {/* Measured layout: hidden until the viewport is known, so nothing jumps on load */}
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: vp ? 1 : 0 }}>
          {/* ---------- Giant word (sinks and fades) ---------- */}
          <div
            className="absolute pointer-events-none will-change-transform"
            aria-hidden="true"
            style={{
              top: L.wordTop,
              left: L.wordLeft,
              height: L.wordSize,
              transformOrigin: "0% 50%",
              transform: `translate3d(0, ${t * 18}svh, 0) scale(${1 + t * 0.06})`,
              opacity: 1 - introOut,
            }}
          >
            {L.mobile ? (
              /* phones & tablets: two staggered lines, "Next" left and "Gen" right */
              <span
                className="block font-brand-display text-brand-mulberry-wine leading-none select-none hero-rise"
                style={{ fontSize: L.wordSize, width: (vp?.W ?? 390) - 40 + 0.03 * L.wordSize, letterSpacing: "-0.02em", animationDelay: "100ms" }}
              >
                <span className="block">Next</span>
                <span className="block text-right" style={{ marginTop: -0.16 * L.wordSize }}>
                  Gen
                </span>
              </span>
            ) : (
              <span
                className="font-brand-display text-brand-mulberry-wine leading-none whitespace-nowrap select-none hero-rise"
                style={{ fontSize: L.wordSize, letterSpacing: "-0.02em", animationDelay: "100ms" }}
              >
                NextGen
              </span>
            )}
          </div>

          {/* ---------- Stage-1 heading ---------- */}
          <div
            className="absolute inset-x-0 flex flex-col items-center text-center px-6"
            style={{ top: L.head, opacity: textIn, transform: `translateY(${(1 - textIn) * 24}px)` }}
            aria-hidden={textIn < 0.5}
          >
            <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant">Four crafts · One studio</span>
            <h2 className="mt-3 font-brand-display text-brand-mulberry-wine text-[26px] lg:text-[40px] leading-[1.1]">Every craft, under one roof.</h2>
          </div>

          {/* ---------- The four guests ---------- */}
          {GUESTS.map((g, i) => {
            /* a gentle cascade: each guest starts a beat after the one before */
            const k = sine(clamp((t - i * 0.04) / 0.88));
            const A = L.a[i];
            const B = L.b[i];
            const base = A.h;
            const cx = lerp(A.cx, B.cx, k);
            const by = lerp(A.by, B.by, k);
            const s = lerp(1, B.h / base, k);
            const w = base * g.ar;
            const z = k < 0.5 ? L.za[i] : 1;
            return (
              <div
                key={g.key}
                className="absolute left-0 top-0 will-change-transform"
                style={{
                  width: w,
                  height: base,
                  transform: `translate3d(${cx - w / 2}px, ${by - base}px, 0) scale(${s})`,
                  transformOrigin: "50% 100%",
                  zIndex: z,
                }}
              >
                <div
                  className="relative w-full h-full hero-rise"
                  style={{
                    animationDelay: `${250 + i * 110}ms`,
                    maskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                    WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 98%)",
                  }}
                >
                  <Image src={g.src} alt={g.alt} fill priority sizes="(max-width: 1024px) 50vw, 30vw" className="object-contain object-bottom" />
                </div>
              </div>
            );
          })}

          {/* ---------- Stage-1 copy under each guest ---------- */}
          {GUESTS.map((g, i) => {
            const slot = L.text[i];
            const o = clamp(textIn * 1.4 - i * 0.12);
            return (
              <div
                key={g.key}
                className="absolute z-10 flex flex-col items-center text-center"
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: slot.width,
                  opacity: o,
                  transform: `translateY(${(1 - o) * 20}px)`,
                  pointerEvents: o > 0.6 ? "auto" : "none",
                }}
                aria-hidden={o < 0.5}
              >
                {!L.mobile && (
                  <span className="flex items-center gap-3 font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant tabular-nums">
                    <span className="block h-px w-6 bg-brand-rose-gold" aria-hidden="true" />
                    {g.index}
                  </span>
                )}
                <h3 className="lg:mt-2 font-brand-display text-brand-mulberry-wine text-[20px] lg:text-[28px] leading-[1.15]">{g.title}</h3>
                {!L.mobile && <p className="mt-2 font-brand-body font-light text-[14px] leading-[1.65] text-brand-on-surface-variant">{g.copy}</p>}
                <a
                  href="/services"
                  className="group mt-1.5 lg:mt-3 inline-flex items-center gap-2 font-brand-label text-[11px] lg:text-brand-label-md uppercase tracking-[0.14em] text-brand-mulberry-wine"
                >
                  <span className="link-line pb-0.5">Explore</span>
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>

        {/* ---------- Stage-0 tagline + actions ----------
            Phones: one left-aligned column. Laptops: headline left, copy + actions right. */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 pt-12 bg-gradient-to-t from-white via-white/95 to-white/0"
          style={{ opacity: 1 - introOut, transform: `translateY(${introOut * -30}px)`, pointerEvents: introOut > 0.5 ? "none" : "auto" }}
        >
          <div ref={bandRef} className="max-w-[1280px] mx-auto px-5 lg:px-12 pb-8 lg:pb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-12">
            <div className="hero-rise" style={{ animationDelay: "700ms" }}>
              <span className="flex items-center gap-3 font-brand-eyebrow text-[10px] sm:text-brand-eyebrow max-sm:tracking-[0.2em] uppercase text-brand-on-surface-variant whitespace-nowrap">
                <span className="block h-px w-8 bg-brand-rose-gold" aria-hidden="true" />
                Luxury Hair &amp; Beauty · Bodakdev
              </span>
              <h1 className="mt-3 lg:mt-4 font-brand-display text-brand-mulberry-wine text-[29px] sm:text-[38px] lg:text-[46px] leading-[1.08] tracking-[-0.01em] text-balance">
                A premium salon experience,
                <br className="hidden sm:block" /> crafted for every you.
              </h1>
            </div>
            <div className="flex flex-col gap-5 lg:max-w-[460px] hero-rise" style={{ animationDelay: "850ms", paddingRight: L.bandPadR }}>
              <p className="hidden sm:block font-brand-body font-light text-[15px] leading-[1.7] text-brand-on-surface-variant">
                Hair, skin, bridal and grooming by Bodakdev&rsquo;s most thoughtful artists &mdash; unhurried, precise and entirely yours.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <button
                  type="button"
                  onClick={onBook}
                  className="inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80 transition-colors duration-500 font-brand-label text-brand-label-lg uppercase px-7 lg:px-9 py-4 lg:py-[18px] cursor-pointer"
                >
                  Book a Visit
                </button>
                <button
                  type="button"
                  onClick={() => glideRef.current(1)}
                  className="group inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
                >
                  <span className="link-line pb-1">Meet our crafts</span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="M12 4v16M6 14l6 6 6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
