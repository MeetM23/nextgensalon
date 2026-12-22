"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * Scroll-story hero.
 * A tall section with a sticky, white stage. Scrolling drives one continuous
 * timeline (no scroll-jacking — the page scrolls normally):
 *   anchor 0  → the line-up: four guests, one per craft, in front of a giant
 *               Belgiano "NextGen" set in Mulberry Wine
 *   anchor 1+ → each guest in turn steps forward, the others drift away, and
 *               the giant word behind them becomes their craft (Hair, Skin…)
 * Layers move at different rates (word, people, copy) for a parallax feel.
 * ========================================================================= */

type Character = {
  key: string;
  word: string;
  index: string;
  title: string;
  copy: string;
  src: string;
  alt: string;
  /* intrinsic size of the cut-out, so next/image can reserve space */
  w: number;
  h: number;
};

const CHARACTERS: Character[] = [
  {
    key: "hair",
    word: "Hair",
    index: "01",
    title: "Hair Artistry",
    copy: "Precision cuts, dimensional colour and glossy blow-dries, shaped around you.",
    src: "/images/models/hair-v2.png",
    alt: "Model with long, glossy dark waves",
    w: 829,
    h: 1100,
  },
  {
    key: "skin",
    word: "Skin",
    index: "02",
    title: "Skin & Nails",
    copy: "Botanical facials for a rested glow, finished with immaculate nail artistry.",
    src: "/images/models/skin-v2.png",
    alt: "Model with dewy, luminous skin and a blush-pink manicure",
    w: 773,
    h: 1100,
  },
  {
    key: "bridal",
    word: "Bridal",
    index: "03",
    title: "Bridal & Occasion",
    copy: "Skin-true HD makeup and sculptural updos that last from vows to the last dance.",
    src: "/images/models/bridal-v2.png",
    alt: "Bride with HD makeup, a sculpted chignon and gold jhumkas",
    w: 746,
    h: 1100,
  },
  {
    key: "men",
    word: "Grooming",
    index: "04",
    title: "Grooming for Men",
    copy: "Tailored cuts, beard sculpting and hot-towel rituals, unhurried and precise.",
    src: "/images/models/men-v2.png",
    alt: "Male model with a textured quiff, taper fade and sculpted beard",
    w: 828,
    h: 1100,
  },
];

const N = CHARACTERS.length;
const ANCHORS = N + 1; // line-up + one focus per guest
const SEGMENT_VH = 85; // scroll distance between anchors

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/* Ease each segment (with a short hold at every anchor for free scrolling, e.g. scrollbar drags) */
const easeSegment = (f: number) => {
  const t = clamp((f - 0.06) / 0.88);
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const GLIDE_MS = 900;

type Pose = { x: number; y: number; s: number; o: number; z: number };

/* Where every guest stands at each anchor. x/y in vw/vh, s = scale */
function poseAt(anchor: number, i: number, mobile: boolean): Pose {
  if (anchor === 0) {
    const spread = mobile ? [-27, -9, 11, 31] : [-27, -9, 9, 27];
    const scale = mobile ? [0.36, 0.42, 0.42, 0.36] : [0.46, 0.5, 0.5, 0.46];
    /* lift the busts so faces clear the tagline below */
    const lift = mobile ? [-27, -30, -30, -27] : [-12, -14, -14, -12];
    /* on narrow screens stack left→right so every face stays visible */
    return { x: spread[i], y: lift[i], s: scale[i], o: 1, z: mobile ? i + 1 : i === 1 || i === 2 ? 3 : 2 };
  }
  const focus = anchor - 1;
  if (i === focus) return { x: mobile ? 0 : 13, y: 0, s: 0.95, o: 1, z: 5 };
  if (i < focus) return { x: mobile ? -10 : -6, y: -26, s: 0.86, o: 0, z: 1 };
  return { x: mobile ? 14 : 22, y: 30, s: 0.9, o: 0, z: 1 };
}

export default function ScrollHero({ onBook }: { onBook: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  /* a = continuous anchor position, 0 … ANCHORS-1 */
  const [a, setA] = useState(0);
  const [mobile, setMobile] = useState(false);
  const glideRef = useRef<(anchor: number) => void>(() => {});

  /* ---- One gesture = one stage ----
     While the sticky stage is pinned, a wheel notch, trackpad swipe, touch swipe or
     arrow key glides the page to the next (or previous) anchor. Past the last stage
     (or above the first) scrolling falls through to the normal page. */
  useEffect(() => {
    let animating = false;
    let current = 0; // anchor the running glide is heading to
    let raf = 0;
    /* wheel-gesture tracking: one gesture (a notch, or a whole trackpad swipe incl. inertia) = one stage */
    let lastWheelT = 0;
    let lastAbs = 0;
    let lastDir = 0;
    let gestureInHero = false;
    let touchY: number | null = null;

    const geometry = () => {
      const el = sectionRef.current!;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const travel = el.offsetHeight - window.innerHeight;
      return { top, travel };
    };
    const anchorY = (anchor: number) => {
      const { top, travel } = geometry();
      return Math.round(top + (travel * anchor) / (ANCHORS - 1));
    };
    /* position on the timeline (0 … ANCHORS-1), or null when the stage is not pinned */
    const position = () => {
      const { top, travel } = geometry();
      const y = window.scrollY;
      if (y < top - 2 || y > top + travel + 2) return null;
      return clamp((y - top) / travel) * (ANCHORS - 1);
    };

    const glide = (anchor: number) => {
      cancelAnimationFrame(raf);
      const from = window.scrollY;
      const to = anchorY(anchor);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dur = reduce ? 1 : GLIDE_MS;
      const t0 = performance.now();
      animating = true;
      current = anchor;
      const step = (now: number) => {
        const t = clamp((now - t0) / dur);
        window.scrollTo({ top: from + (to - from) * easeInOut(t), behavior: "instant" });
        if (t < 1) raf = requestAnimationFrame(step);
        else animating = false;
      };
      raf = requestAnimationFrame(step);
    };
    glideRef.current = glide;

    /* returns true when the gesture was consumed by the hero */
    const stepBy = (dir: 1 | -1) => {
      let target: number;
      if (animating) {
        /* a fresh gesture mid-glide re-aims at the following stage — never dropped */
        target = current + dir;
      } else {
        const pos = position();
        if (pos === null) return false;
        target = dir > 0 ? Math.floor(pos + 0.05) + 1 : Math.ceil(pos - 0.05) - 1;
      }
      if (target < 0 || target > ANCHORS - 1) return false;
      glide(target);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0) return; // pinch-zoom / horizontal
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
      /* rest of the same gesture: absorbed if it started in the hero, otherwise native */
      if (gestureInHero) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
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
      const leaving = pos !== null && ((dy > 0 && pos > ANCHORS - 1.05) || (dy < 0 && pos < 0.05));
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

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;
      const raw = p * (ANCHORS - 1);
      const seg = Math.min(Math.floor(raw), ANCHORS - 2);
      setA(seg + easeSegment(raw - seg));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onResize = () => {
      setMobile(window.innerWidth < 768);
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

  const seg = Math.min(Math.floor(a), ANCHORS - 2);
  const f = a - seg;
  const nearest = Math.round(a); // anchor whose copy is showing
  const introOut = clamp(a * 1.6); // 0 at line-up → 1 shortly after

  /* Jump the page to the scroll position of an anchor */
  const goTo = (anchor: number) => glideRef.current(anchor);

  const words = ["NextGen", ...CHARACTERS.map((c) => c.word)];

  return (
    <section
      ref={sectionRef}
      data-hero
      aria-label="NextGen Salon — hair, skin, bridal and grooming"
      className="relative bg-white"
      style={{ height: `${100 + SEGMENT_VH * (ANCHORS - 1)}svh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Soft champagne glow — gives the white stage depth without colour noise */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 62%, rgba(254,230,212,0.85) 0%, rgba(254,230,212,0.35) 45%, rgba(255,255,255,0) 75%)",
          }}
        />

        {/* ---------- Layer 1: giant word (moves fastest — parallax) ---------- */}
        <div className="absolute inset-x-0 top-[118px] md:top-[150px] bottom-0 pointer-events-none" aria-hidden="true">
          {words.map((w, j) => {
            const d = j - a; // distance from the current anchor
            const o = clamp(1 - Math.abs(d) * 2);
            if (o <= 0) return null;
            return (
              <div
                key={w}
                className="absolute inset-x-0 top-0 flex justify-center will-change-transform"
                style={{ transform: `translate3d(${d * -18 + (j > 0 && !mobile ? -10 : 0)}vw, ${d * 22}vh, 0)`, opacity: o }}
              >
                <span
                  className="font-brand-display text-brand-mulberry-wine leading-none whitespace-nowrap select-none"
                  style={{
                    /* short words set larger so letters show either side of the head */
                    fontSize: `min(${clamp(110 / w.length, mobile ? 19 : 17, mobile ? 34 : 26)}vw, ${mobile ? 30 : 40}svh)`,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {w}
                </span>
              </div>
            );
          })}
        </div>

        {/* ---------- Layer 2: the guests ---------- */}
        <div className="absolute inset-0 pointer-events-none">
          {CHARACTERS.map((c, i) => {
            const p0 = poseAt(seg, i, mobile);
            const p1 = poseAt(seg + 1, i, mobile);
            const x = lerp(p0.x, p1.x, f);
            const y = lerp(p0.y, p1.y, f);
            const s = lerp(p0.s, p1.s, f);
            const o =
              p1.o < p0.o ? lerp(p0.o, p1.o, clamp(f * 2.2)) : p1.o > p0.o ? lerp(p0.o, p1.o, clamp(f * 2.2 - 1.2)) : p0.o;
            const z = f < 0.5 ? p0.z : p1.z;
            if (o <= 0.01) return null;
            return (
              <div
                key={c.key}
                className="absolute bottom-0 left-1/2 will-change-transform"
                style={{
                  height: mobile ? "74svh" : "84svh",
                  aspectRatio: `${c.w} / ${c.h}`,
                  transform: `translate3d(calc(-50% + ${x}vw), ${y}vh, 0) scale(${s})`,
                  transformOrigin: "50% 100%",
                  opacity: o,
                  zIndex: z,
                  /* dissolve the crop line into the white stage */
                  maskImage: "linear-gradient(to bottom, #000 72%, transparent 97%)",
                  WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 97%)",
                }}
              >
                <Image src={c.src} alt={c.alt} fill priority={i < 2} sizes="(max-width: 768px) 80vw, 45vw" className="object-contain object-bottom" />
              </div>
            );
          })}
        </div>

        {/* ---------- Layer 3a: line-up tagline ---------- */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center text-center px-6 pb-9 md:pb-10 pt-16 bg-gradient-to-t from-white via-white/95 to-transparent"
          style={{ opacity: 1 - introOut, transform: `translateY(${introOut * 40}px)`, pointerEvents: introOut > 0.5 ? "none" : "auto" }}
        >
          <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant hero-rise" style={{ animationDelay: "200ms" }}>
            Luxury Hair &amp; Beauty · Bodakdev
          </span>
          <h1 className="mt-4 font-brand-display text-brand-mulberry-wine text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.1] hero-rise" style={{ animationDelay: "350ms" }}>
            A premium salon experience,
            <br className="hidden sm:block" /> crafted for every you.
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 hero-rise" style={{ animationDelay: "500ms" }}>
            <button
              type="button"
              onClick={onBook}
              className="inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80 transition-colors duration-500 font-brand-label text-brand-label-lg uppercase px-9 py-[18px] cursor-pointer"
            >
              Book a Visit
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              className="group inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
            >
              <span className="link-line pb-1">Meet our crafts</span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <path d="M12 4v16M6 14l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ---------- Layer 3b: craft copy (moves slowest) ---------- */}
        {CHARACTERS.map((c, i) => {
          const d = i + 1 - a;
          const o = clamp(1 - Math.abs(d) * 2.2);
          if (o <= 0) return null;
          return (
            <div
              key={c.key}
              className={`absolute z-10 ${
                mobile
                  ? "inset-x-0 bottom-0 px-6 pb-8 pt-20 bg-gradient-to-t from-white via-white/90 to-transparent text-center items-center"
                  : "left-[max(3rem,calc((100vw-1280px)/2+3rem))] bottom-[max(3rem,9svh)] max-w-[400px] items-start"
              } flex flex-col gap-4`}
              style={{
                opacity: o,
                transform: `translateY(${d * (mobile ? 30 : 60)}px)`,
                pointerEvents: o > 0.6 ? "auto" : "none",
              }}
            >
              <div className="flex items-center gap-4">
                <span className="block h-px w-8 bg-brand-rose-gold" aria-hidden="true" />
                <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant tabular-nums">
                  {c.index} / {String(N).padStart(2, "0")}
                </span>
              </div>
              <h2 className="font-brand-display text-brand-mulberry-wine text-[32px] md:text-[44px] leading-[1.05]">{c.title}</h2>
              <p className="font-brand-body font-light text-[15px] md:text-base leading-[1.7] text-brand-on-surface-variant">{c.copy}</p>
              <a href="#services" className="group inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine">
                <span className="link-line pb-1">Explore the menu</span>
                <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          );
        })}

        {/* ---------- Chapter rail ---------- */}
        <nav
          aria-label="Hero chapters"
          className="hidden md:flex absolute z-20 right-[max(2rem,calc((100vw-1280px)/2+3rem))] top-1/2 -translate-y-1/2 flex-col gap-4"
        >
          {CHARACTERS.map((c, i) => {
            const on = nearest === i + 1;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => goTo(i + 1)}
                aria-current={on ? "step" : undefined}
                className="group flex items-center justify-end gap-3 cursor-pointer"
              >
                <span
                  className={`font-brand-eyebrow text-[10px] tracking-[0.2em] uppercase transition-all duration-500 ${
                    on ? "text-brand-mulberry-wine opacity-100" : "text-brand-on-surface-variant opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {c.word}
                </span>
                <span className={`block h-px transition-all duration-500 ${on ? "w-10 bg-brand-mulberry-wine" : "w-5 bg-brand-mulberry-wine/30 group-hover:bg-brand-mulberry-wine/60"}`} />
              </button>
            );
          })}
        </nav>

        {/* ---------- Scroll cue + progress ---------- */}
        <div className="absolute z-20 left-1/2 -translate-x-1/2 bottom-3 hidden md:block w-24 h-px bg-brand-mulberry-wine/15 overflow-hidden" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 bg-brand-mulberry-wine" style={{ width: `${(a / (ANCHORS - 1)) * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
