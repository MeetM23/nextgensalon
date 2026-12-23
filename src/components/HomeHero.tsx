"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, HAIRLINE } from "@/components/icons";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * Home hero — two stages on one sticky ivory stage.
 *   stage 0 → the opening: the headline and actions on the left, one tall
 *             portrait on the right. Nothing else competes with them.
 *   stage 1 → one scroll later the headline fades away and the other three
 *             guests deal out from behind the portrait into four arches, each with its craft, a line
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
    src: "/images/models/hair-v3.png",
    alt: "Model with long, glossy dark waves",
    ar: 829 / 1100,
    face: [0.52, 0.3], // centre of the face within the cut-out (x, y)
    ground: "bg-brand-champagne-blush",
  },
  {
    key: "bridal",
    index: "02",
    title: "Bridal & Occasion",
    copy: "Skin-true HD makeup and sculptural updos that last from vows to the last dance.",
    src: "/images/models/bridal-v3.png",
    alt: "Bride with HD makeup, a sculpted chignon and gold jhumkas",
    ar: 746 / 1100,
    face: [0.36, 0.33],
    ground: "bg-brand-champagne-blush",
  },
  {
    key: "men",
    index: "03",
    title: "Grooming for Men",
    copy: "Tailored cuts, beard sculpting and hot-towel rituals, unhurried and precise.",
    src: "/images/models/men-v3.png",
    alt: "Male model with a textured quiff, taper fade and sculpted beard",
    ar: 828 / 1100,
    face: [0.42, 0.34],
    ground: "bg-brand-eucalyptus",
  },
  {
    /* the focal portrait: direct gaze, the one large panel of the opening spread */
    key: "skin",
    index: "04",
    title: "Skin & Nails",
    copy: "Botanical facials for a rested glow, finished with immaculate nail artistry.",
    src: "/images/models/skin-v3.png",
    alt: "Model with dewy, luminous skin and a blush-pink manicure",
    ar: 773 / 1100,
    face: [0.4, 0.37],
    ground: "bg-brand-champagne-blush",
  },
];

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const GLIDE_MS = 1100;
const sine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

/* Stage 0 has no feathering at all: every figure is cropped cleanly by her panel.
   On the way to the arches the foot and the sides soften (k: 0 → 1). */
const footMask = (k: number) =>
  `linear-gradient(to bottom, #000 ${100 - 40 * k}%, rgba(0,0,0,${1 - 0.25 * k}) ${100 - 26 * k}%, rgba(0,0,0,${1 - 0.7 * k}) ${100 - 13 * k}%, rgba(0,0,0,${1 - k}) ${100 - 3 * k}%)`;
const sideMask = (f: number) =>
  `linear-gradient(to right, rgba(0,0,0,${f > 0 ? 0 : 1}) 0%, #000 ${f}%, #000 ${100 - f}%, rgba(0,0,0,${f > 0 ? 0 : 1}) 100%)`;
const ARCH_FADE = 16; // % of the figure's width softened on each side, inside the arch

type Rect = { left: number; top: number; width: number; height: number };
/* Stand a figure in a stage-0 panel: scaled to over-fill the panel's width (so the panel
   edge crops her, never a cut-out edge), her face centred on (ax, ay) of the panel */
function stand(p: Rect, g: (typeof GUESTS)[number], fill: number, ay: number): Pose {
  const fw = p.width * fill;
  const fh = fw / g.ar;
  const want = p.left + p.width / 2 + (0.5 - g.face[0]) * fw;
  const cx = Math.min(p.left + fw / 2, Math.max(p.left + p.width - fw / 2, want));
  const by = Math.max(p.top + p.height, p.top + ay * p.height + (1 - g.face[1]) * fh);
  return { cx, by, h: fh };
}

type Pose = { cx: number; by: number; h: number }; // centre x, bottom y, height (px)
type Slot = { left: number; top: number; width: number };

/* Pixel layout of both stages for a viewport */
function layout(W: number, H: number, band: number) {
  const mobile = W < 1024;
  const a: Pose[] = [];
  const b: Pose[] = [];
  const pa: Rect[] = []; // stage-0 panels
  const text: Slot[] = [];
  const arch: (Slot & { height: number })[] = [];
  let sidePad = 24; // stage-1 page margin
  let head: number; // top of the stage-1 heading

  if (!mobile) {
    /* stage 0: one tall portrait on the right margin, between the header and the craft
       index. The other three guests wait behind it, unseen, until the scroll deals them out. */
    const padX = Math.max(48, (W - 1280) / 2 + 48);
    const top0 = 128;
    const ph = Math.max(240, H - 112 - top0);
    const pw = Math.min(0.42 * (W - 2 * padX), 0.78 * ph);
    const focal = { left: W - padX - pw, top: top0, width: pw, height: ph };
    GUESTS.forEach((g) => {
      pa.push(focal);
      a.push(stand(focal, g, 1.14, 0.4));
    });

    /* stage 1: an editorial arch gallery. Four tall arches, the 2nd and 4th dropped
       a step lower, each guest standing inside hers; the copy left-aligned beneath */
    const gap = 32;
    const cw = (W - 2 * padX - 3 * gap) / 4;
    const headingH = 104;
    const textH = 168;
    const stagger = Math.min(56, 0.06 * H);
    const archPad = 0.14 * cw; // air above the head inside the arch
    const hb = Math.max(160, Math.min(cw * 1.12, H - 68 - headingH - 28 - archPad - stagger - textH - 28));
    const total1 = headingH + 28 + archPad + hb + stagger + textH;
    head = 68 + Math.max(12, (H - 68 - total1) / 2);
    const archTop = head + headingH + 28;
    GUESTS.forEach((_, k) => {
      const left = padX + k * (cw + gap);
      const off = k % 2 ? stagger : 0;
      const by = archTop + off + archPad + hb;
      b.push({ cx: left + cw / 2, by, h: hb });
      arch.push({ left, top: archTop + off, width: cw, height: archPad + hb });
      text.push({ left, top: by + 22, width: cw });
    });
    sidePad = padX;
  } else {
    /* stage 0 (mobile first): the portrait fills the space between the header and the
       text block; the other three guests wait behind it. */
    const bandH = band || 260;
    const top0 = 108;
    const focal = { left: 20, top: top0, width: W - 40, height: Math.max(140, H - bandH - 8 - top0) };
    GUESTS.forEach((g) => {
      pa.push(focal);
      a.push(stand(focal, g, 1.2, 0.4));
    });

    /* stage 1: a 2×2 arch gallery, the right column dropped a half step */
    const padX = 20;
    const gap = 14;
    const cw = (W - 2 * padX - gap) / 2;
    const headingH = 70;
    const textH = 74;
    const archPad = 0.12 * cw;
    const stagger = Math.min(28, 0.03 * H);
    const hb = Math.max(100, Math.min(cw * 1.08, (H - 68 - headingH - 16 - 2 * (archPad + textH) - gap - stagger - 16) / 2));
    const total1 = headingH + 16 + 2 * (archPad + hb + textH) + gap + stagger;
    head = 68 + Math.max(8, (H - 68 - total1) / 2);
    const row1 = head + headingH + 16;
    const row2 = row1 + archPad + hb + textH + gap;
    GUESTS.forEach((_, k) => {
      const left = padX + (k % 2) * (cw + gap);
      const top = (k < 2 ? row1 : row2) + (k % 2 ? stagger : 0);
      const by = top + archPad + hb;
      b.push({ cx: left + cw / 2, by, h: hb });
      arch.push({ left, top, width: cw, height: archPad + hb });
      text.push({ left, top: by + 10, width: cw });
    });
    sidePad = padX;
  }
  return { mobile, a, b, pa, text, arch, head, sidePad };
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
    <section ref={ref} data-hero aria-label="NextGen Salon — hair, skin, bridal and grooming" className="relative bg-brand-surface" style={{ height: "200svh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Measured layout: hidden until the viewport is known, so nothing jumps on load */}
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: vp ? 1 : 0 }}>
          {/* ---------- Stage-1 heading: editorial, left-aligned; intro + link on the right ---------- */}
          <div
            className="absolute flex items-end justify-between gap-10"
            style={{
              top: L.head,
              left: L.sidePad,
              right: L.sidePad,
              opacity: textIn,
              transform: `translateY(${(1 - textIn) * 24}px)`,
              pointerEvents: textIn > 0.6 ? "auto" : "none",
            }}
            aria-hidden={textIn < 0.5}
          >
            <div>
              <span className="flex items-center gap-3 font-brand-eyebrow text-[11px] sm:text-brand-eyebrow max-sm:tracking-[0.16em] uppercase text-brand-on-surface-variant whitespace-nowrap">
                <span className="block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />
                Four crafts · One studio
              </span>
              <h2 className="mt-2 lg:mt-3 font-brand-display text-brand-mulberry-wine text-[28px] lg:text-[44px] leading-[1.05] tracking-[-0.01em]">
                Every craft, <span className="text-brand-wine-80">under one roof.</span>
              </h2>
            </div>
            {!L.mobile && (
              <div className="flex flex-col items-start gap-4 max-w-[340px] pb-1">
                <p className="font-brand-body text-[16px] leading-[1.65] text-brand-on-surface-variant">
                  Four specialist teams, one unhurried studio &mdash; each visit is planned around you.
                </p>
                <a href="/services" className="group inline-flex items-center gap-3 font-brand-label text-brand-label-md uppercase text-brand-mulberry-wine">
                  <span className="link-line pb-0.5">All services</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* ---------- The four portraits: each a panel that reshapes into her arch ---------- */}
          {GUESTS.map((g, i) => {
            /* a gentle cascade: each portrait starts a beat after the one before */
            const k = sine(clamp((t - i * 0.04) / 0.88));
            const P0 = L.pa[i];
            const P1 = L.arch[i];
            const left = lerp(P0.left, P1.left, k);
            const top = lerp(P0.top, P1.top, k);
            const width = lerp(P0.width, P1.width, k);
            const height = lerp(P0.height, P1.height, k);
            const r = lerp(2, width / 2, k); // square editorial panel → arch
            const A = L.a[i];
            const B = L.b[i];
            const base = A.h;
            const cx = lerp(A.cx, B.cx, k);
            const by = lerp(A.by, B.by, k);
            const sc = lerp(1, B.h / base, k);
            const w = base * g.ar;
            const mask = `${footMask(k)}, ${sideMask(ARCH_FADE * k)}`;
            const edge = L.mobile ? 5 : 8;
            const shown = i === 3 ? 1 : clamp(k * 5); // the three behind the portrait appear as they leave it
            return (
              <div
                key={g.key}
                className="absolute left-0 top-0 will-change-transform"
                style={{ width, height, opacity: shown, zIndex: i === 3 ? 1 : 0, transform: `translate3d(${left}px, ${top}px, 0)` }}
              >
                <div
                  className={`absolute inset-0 overflow-hidden hero-rise ${g.ground}`}
                  style={{
                    animationDelay: `${250 + i * 110}ms`,
                    borderRadius: `${r}px ${r}px 0 0`,
                  }}
                >
                  <div
                    className="absolute left-0 top-0 will-change-transform"
                    style={{
                      width: w,
                      height: base,
                      transform: `translate3d(${cx - w / 2 - left}px, ${by - base - top}px, 0) scale(${sc})`,
                      transformOrigin: "50% 100%",
                      maskImage: mask,
                      WebkitMaskImage: mask,
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                    }}
                  >
                    <Image src={g.src} alt={g.alt} fill priority sizes="(max-width: 1024px) 60vw, 34vw" className="object-contain object-bottom" />
                  </div>
                  {/* fine ivory inner hairline, drawn in as the arch forms */}
                  <div
                    aria-hidden="true"
                    className="absolute border border-b-0 border-brand-ivory/70 pointer-events-none"
                    style={{ top: edge, left: edge, right: edge, bottom: 0, borderRadius: `${r}px ${r}px 0 0`, opacity: clamp((k - 0.35) / 0.5) }}
                  />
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
                className="absolute z-10 flex flex-col items-start text-left"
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
                <span className="font-brand-eyebrow text-[11px] lg:text-brand-eyebrow uppercase text-brand-wine-80 tabular-nums">{g.index}</span>
                <h3 className="mt-0.5 lg:mt-1 font-brand-display text-brand-mulberry-wine text-[19px] lg:text-[24px] xl:text-[27px] leading-[1.15]">{g.title}</h3>
                {!L.mobile && <p className="mt-2 font-brand-body text-[15px] leading-[1.6] text-brand-on-surface-variant">{g.copy}</p>}
                <a
                  href="/services"
                  className="group mt-1 lg:mt-3 inline-flex items-center gap-2 font-brand-label text-[11px] lg:text-brand-label-md uppercase text-brand-mulberry-wine"
                >
                  <span className="link-line pb-0.5">Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={HAIRLINE} aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        {/* ---------- Stage-0 headline + actions ----------
            Phones: a block under the portrait. Laptops: a column beside it, centred on its height. */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 pt-12 bg-gradient-to-t from-brand-surface via-brand-surface/95 to-brand-surface/0 lg:top-[128px] lg:bottom-[112px] lg:pt-0 lg:bg-none"
          style={{ opacity: 1 - introOut, transform: `translateY(${introOut * -30}px)`, pointerEvents: introOut > 0.5 ? "none" : "auto" }}
        >
          <div ref={bandRef} className="max-w-[1280px] mx-auto px-5 lg:px-12 pb-8 lg:pb-0 lg:h-full lg:flex lg:items-center">
            <div className="lg:w-[54%]">
              <div className="hero-rise" style={{ animationDelay: "150ms" }}>
                <span className="flex items-center gap-3 font-brand-eyebrow text-[11px] sm:text-brand-eyebrow max-sm:tracking-[0.16em] uppercase text-brand-on-surface-variant whitespace-nowrap">
                  <span className="block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />
                  Luxury Hair &amp; Beauty · Bodakdev
                </span>
                <h1 className="mt-3 lg:mt-6 font-brand-display text-brand-mulberry-wine text-[30px] sm:text-[40px] lg:text-[clamp(40px,min(4.5vw,8.4svh),70px)] leading-[1.06] tracking-[-0.01em] text-balance">
                  A premium salon experience, crafted for every you.
                </h1>
              </div>
              <div className="mt-5 lg:mt-8 hero-rise" style={{ animationDelay: "350ms" }}>
                <p className="hidden sm:block max-w-[460px] font-brand-body text-[16px] lg:text-[17px] leading-[1.7] text-brand-on-surface-variant">
                  Hair, skin, bridal and grooming by Bodakdev&rsquo;s most thoughtful artists &mdash; unhurried, precise and entirely yours.
                </p>
                <div className="sm:mt-7 lg:mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <button
                    type="button"
                    onClick={onBook}
                    className="btn-sweep inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush font-brand-label text-brand-label-lg uppercase px-7 lg:px-9 py-4 lg:py-[18px] cursor-pointer"
                  >
                    Book a Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => glideRef.current(1)}
                    className="group inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
                  >
                    <span className="link-line pb-1">Meet our crafts</span>
                    <ArrowDown className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Stage-0 craft index: one quiet line under the spread (laptops) ---------- */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-9 pointer-events-none"
          style={{ opacity: 1 - introOut }}
        >
          <div className="max-w-[1280px] mx-auto px-12">
            <div className="hero-rise flex items-center justify-between border-t border-brand-mulberry-wine/15 pt-4 pr-24 xl:pr-0" style={{ animationDelay: "550ms" }}>
              {GUESTS.map((g) => (
                <span key={g.key} className="font-brand-label text-[11px] tracking-[0.16em] uppercase text-brand-on-surface-variant">
                  <span className="mr-3 text-brand-wine-80 tabular-nums">{g.index}</span>
                  {g.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
