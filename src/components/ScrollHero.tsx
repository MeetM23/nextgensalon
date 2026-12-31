"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, HAIRLINE } from "@/components/icons";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * Services hero: a scroll story on one sticky ivory stage.
 *   anchor 0  → the group portrait: five guests, shoulder to shoulder,
 *               cropped by the blush panel that holds the
 *               headline (one row on wide stages, two rows on tall ones)
 *   anchor 1+ → the panel drops away, each guest in turn steps forward and
 *               the others drift off, while the craft title travels in
 * Titles, people and copy move at different rates for a parallax feel.
 * ========================================================================= */

type Character = {
  key: string;
  /** short label for the chapter rail */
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
    copy: "Cuts, colour, hair spas and smoothing, shaped around the way you wear your hair.",
    src: "/images/models/hair-v3.png",
    alt: "Model with long, glossy dark waves",
    w: 829,
    h: 1100,
  },
  {
    key: "skin",
    word: "Skin",
    index: "02",
    title: "Skin & Nails",
    copy: "Facials, masques and hand and foot rituals, with nails from soft neutrals to chrome.",
    src: "/images/models/skin-v3.png",
    alt: "Model with dewy, luminous skin and a blush-pink manicure",
    w: 773,
    h: 1100,
  },
  {
    key: "bridal",
    word: "Bridal",
    index: "03",
    title: "Bridal & Occasion",
    copy: "HD and airbrush makeup, upstyles and saree draping for weddings and celebrations.",
    src: "/images/models/bridal-v3.png",
    alt: "Bride with HD makeup, a sculpted chignon and gold jhumkas",
    w: 746,
    h: 1100,
  },
  {
    key: "men",
    word: "Grooming",
    index: "04",
    title: "Grooming for Men",
    copy: "Precise cuts, beard trims, hair spas and skin care, shaped around how you like to look.",
    src: "/images/models/men-v3.png",
    alt: "Male model with a textured quiff, taper fade and sculpted beard",
    w: 828,
    h: 1100,
  },
];

/* Everyone in the group portrait: the four crafts plus one guest who has no chapter of
   his own, and leaves the stage when the story starts */
const GUESTS: Pick<Character, "key" | "src" | "alt" | "w" | "h">[] = [
  ...CHARACTERS,
  {
    key: "men-2",
    src: "/images/models/men-wine-v3.png",
    alt: "Smiling male model with a textured crop, short beard and wine shirt",
    w: 1034,
    h: 1100,
  },
];

const N = CHARACTERS.length;
const ANCHORS = N + 1; // line-up + one focus per guest
/* Left to right in the one-row portrait. Bridal closes it: hers is the only cut-out
   with a natural right side, the others need a neighbour in front of their crop line. */
const ROW = [0, 4, 1, 3, 2];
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
/* Phones get their own cover (PhoneCover); matches Tailwind's `md` breakpoint */
const PHONE_QUERY = "(max-width: 767px)";

type Pose = { x: number; y: number; s: number; o: number; z: number };
type Stage = { W: number; H: number; panel: number };

/* Below this the story uses its stacked, centred layout */
const isCompact = (st: Stage) => st.W < 1024 || st.W < st.H;
/* Unscaled figure height, px */
const figureHeight = (st: Stage) => st.H * (isCompact(st) ? 0.82 : 0.9);

/* The group portrait, in px: left edge, top edge and height of each figure.
   Most cut-outs are cropped straight down their right side, so each guest stands in
   front of the one to the left. */
function groupPortrait({ W, H, panel }: Stage) {
  const top = W < 1024 ? 96 : 112; // just under the logo
  const V = H - panel - top; // room above the panel
  const width = (i: number, h: number) => (h * GUESTS[i].w) / GUESTS[i].h;

  if (W < V * 1.6) {
    /* Tall stage: Hair and Grooming behind, the other three in front, every face clear */
    const k = Math.min(1, V / W);
    const slack = Math.max(0, V - W * k);
    const t = top + Math.min(slack * 0.25, 0.06 * W);
    const drop = 0.5 * W * k + Math.min(slack * 0.5, 0.05 * W);
    /* every figure reaches behind the panel, so no crop line shows */
    const reach = top + V + 2;
    const back = Math.max(W * k, reach - t);
    const front = Math.max(0.82 * W * k, reach - t - drop);
    const from = W / 2 - 0.59 * front;
    return [
      { left: W - 1.2 * W * k, top: t + 0.03 * W * k, h: back, z: 1 },
      { left: from - 0.1 * front, top: t + drop, h: front * 0.96, z: 3 },
      { left: from + 0.686 * front, top: t + drop + 0.01 * W * k, h: front, z: 5 },
      { left: 1.06 * W - width(3, back), top: t, h: back, z: 2 },
      { left: from + 0.25 * front, top: t + drop + 0.07 * W * k, h: front, z: 4 },
    ];
  }

  /* Wide stage: one centred row, shown to the chest with air at both sides.
     Sizes even out the faces, as Skin is photographed closer than the rest. */
  const scale = [1, 0.93, 0.97, 1, 1.04];
  const dip = [0.03, 0.06, 0.05, 0, 0.02];
  /* of h, between neighbours along ROW: hides each crop line, stays clear of every face */
  const overlap = [0.25, 0.5, 0.24, 0.24, 0];
  const units = scale.reduce((sum, k, i) => sum + width(i, k), 0) - overlap.reduce((a, b) => a + b, 0);
  const h = Math.min(V / 0.9, (0.98 * W) / units);
  const y = Math.max(top, top + V - 0.95 * h);
  const figs: { left: number; top: number; h: number; z: number }[] = [];
  let left = (W - units * h) / 2;
  ROW.forEach((i, slot) => {
    figs[i] = { left, top: y + dip[i] * h, h: h * scale[i], z: slot + 1 };
    left += width(i, h * scale[i]) - overlap[slot] * h;
  });
  return figs;
}

/* Where every guest stands at each anchor: px from the bottom centre of the stage, s = scale */
function poseAt(anchor: number, i: number, st: Stage): Pose {
  const { W, H } = st;
  const compact = isCompact(st);
  if (anchor === 0) {
    const g = groupPortrait(st)[i];
    const w = (g.h * GUESTS[i].w) / GUESTS[i].h;
    return { x: g.left + w / 2 - W / 2, y: g.top + g.h - H, s: g.h / figureHeight(st), o: 1, z: g.z };
  }
  const focus = anchor - 1;
  if (i === focus) return { x: compact ? 0 : 0.16 * W, y: 0, s: 0.97, o: 1, z: 5 };
  if (i < focus) return { x: (compact ? -0.1 : -0.06) * W, y: -0.26 * H, s: 0.86, o: 0, z: 1 };
  return { x: (compact ? 0.14 : 0.22) * W, y: 0.3 * H, s: 0.9, o: 0, z: 1 };
}

export default function ScrollHero({ onBook }: { onBook: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  /* a = continuous anchor position, 0 … ANCHORS-1 */
  const [aRaw, setA] = useState(0);
  /* Phones open on their own editorial cover (PhoneCover, in normal flow above the stage),
     so their pinned story starts at the first craft: anchor 1 instead of the group portrait */
  const [phone, setPhone] = useState(false);
  const firstRef = useRef(0);
  const a = phone ? Math.max(1, aRaw) : aRaw;
  /* Measured stage; the guests stay hidden until it is known, then make their entrance */
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const mobile = stage ? isCompact(stage) : false;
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
      const first = firstRef.current;
      return Math.round(top + (travel * (anchor - first)) / (ANCHORS - 1 - first));
    };
    /* position on the timeline (first anchor … ANCHORS-1), or null when the stage is not pinned */
    const position = () => {
      const { top, travel } = geometry();
      const y = window.scrollY;
      if (y < top - 2 || y > top + travel + 2) return null;
      const first = firstRef.current;
      return first + clamp((y - top) / travel) * (ANCHORS - 1 - first);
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
      if (target < firstRef.current || target > ANCHORS - 1) return false;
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
      const leaving = pos !== null && ((dy > 0 && pos > ANCHORS - 1.05) || (dy < 0 && pos < firstRef.current + 0.05));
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
      const first = firstRef.current;
      const raw = first + p * (ANCHORS - 1 - first);
      const seg = Math.min(Math.floor(raw), ANCHORS - 2);
      setA(seg + easeSegment(raw - seg));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const phones = window.matchMedia(PHONE_QUERY);
    const onResize = () => {
      firstRef.current = phones.matches ? 1 : 0;
      setPhone(phones.matches);
      const el = stageRef.current;
      if (el) setStage({ W: el.clientWidth, H: el.clientHeight, panel: panelRef.current?.offsetHeight ?? 0 });
      onScroll();
    };
    onResize();
    /* the panel's height settles once the fonts are in */
    const ro = new ResizeObserver(onResize);
    if (stageRef.current) ro.observe(stageRef.current);
    if (panelRef.current) ro.observe(panelRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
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

  return (
    <>
    <PhoneCover onBook={onBook} onExplore={() => goTo(1)} />
    <section
      ref={sectionRef}
      data-hero
      aria-label="Our services: hair, skin, bridal and grooming"
      className="relative bg-brand-ivory h-[var(--story-phone)] md:h-[var(--story)]"
      style={
        {
          "--story": `${100 + SEGMENT_VH * (ANCHORS - 1)}svh`,
          /* one anchor fewer: the group portrait is not part of the phone story */
          "--story-phone": `${100 + SEGMENT_VH * (ANCHORS - 2)}svh`,
        } as React.CSSProperties
      }
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ---------- Layer 1: the guests ---------- */}
        <div className="absolute inset-0 pointer-events-none">
          {GUESTS.map((c, i) => {
            const st = stage ?? { W: 1440, H: 900, panel: 230 };
            const p0 = poseAt(seg, i, st);
            const p1 = poseAt(seg + 1, i, st);
            const x = lerp(p0.x, p1.x, f);
            const y = lerp(p0.y, p1.y, f);
            const s = lerp(p0.s, p1.s, f);
            const o =
              p1.o < p0.o ? lerp(p0.o, p1.o, clamp(f * 2.2)) : p1.o > p0.o ? lerp(p0.o, p1.o, clamp(f * 2.2 - 1.2)) : p0.o;
            const z = f < 0.5 ? p0.z : p1.z;
            /* Crisp in the group, where neighbours and the panel hide the crop lines.
               Alone on the stage, the cropped sides and base soften into the ivory. */
            const edge = `rgba(0,0,0,${1 - clamp(introOut * 2.5)})`;
            const mask = introOut > 0 ? `linear-gradient(to right, ${edge}, #000 14%, #000 84%, ${edge} 99%), linear-gradient(to bottom, #000 76%, ${edge} 99%)` : undefined;
            return (
              <div
                key={c.key}
                className="absolute bottom-0 left-1/2 will-change-transform"
                style={{
                  height: figureHeight(st),
                  aspectRatio: `${c.w} / ${c.h}`,
                  transform: `translate3d(calc(-50% + ${x}px), ${y}px, 0) scale(${s})`,
                  transformOrigin: "50% 100%",
                  opacity: o,
                  zIndex: z,
                  /* hidden, not unmounted: the entrance plays once, never on the way back */
                  visibility: stage && o > 0.01 ? undefined : "hidden",
                  maskImage: mask,
                  maskComposite: "intersect",
                }}
              >
                {/* entrance: one after another, left to right */}
                <div className={`relative w-full h-full ${stage ? "hero-rise" : ""}`} style={{ animationDelay: `${100 + (mobile ? i : ROW.indexOf(i)) * 130}ms` }}>
                  <Image src={c.src} alt={c.alt} fill preload={i < 2} loading={i < 2 ? undefined : "eager"} sizes="(max-width: 1023px) 95vw, 48vw" className="object-contain object-bottom" />
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------- Layer 2: the headline panel; drops away as the story starts ---------- */}
        <div
          ref={panelRef}
          className="max-md:hidden absolute inset-x-0 bottom-0 z-10 bg-brand-champagne-blush"
          style={{ transform: `translateY(${introOut * 101}%)`, visibility: introOut >= 1 ? "hidden" : undefined, pointerEvents: introOut > 0.5 ? "none" : "auto" }}
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 pt-6 pb-7 lg:pt-7 lg:pb-8 grid grid-cols-1 lg:grid-cols-[auto_minmax(0,560px)] lg:justify-between gap-x-16 gap-y-3 lg:items-end">
            <div>
              <p className="font-brand-eyebrow text-[11px] sm:text-brand-eyebrow uppercase text-brand-on-surface-variant hero-rise" style={{ animationDelay: "550ms" }}>
                Services · Bodakdev
              </p>
              <h1 className="mt-3 lg:mt-4 font-brand-display text-brand-mulberry-wine text-[min(28px,7.2vw)] sm:text-[40px] lg:text-[36px] xl:text-[46px] lg:whitespace-nowrap leading-[1.1] tracking-[-0.01em] text-balance hero-rise" style={{ animationDelay: "650ms" }}>
                Find what suits you.
              </h1>
            </div>
            {/* right padding keeps the actions clear of the floating Enquire button */}
            <div className="lg:pr-[110px] hero-rise" style={{ animationDelay: "750ms" }}>
              <p className="font-brand-body text-[15px] lg:text-base leading-[1.65] text-brand-on-surface-variant max-w-[480px] [@media(max-height:560px)]:hidden max-sm:[@media(max-height:760px)]:hidden">
                Four specialities, one menu. Scroll through hair, skin and nails, bridal and grooming, then build your visit.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                <button
                  type="button"
                  onClick={onBook}
                  className="btn-sweep inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush font-brand-label text-brand-label-lg uppercase px-8 py-3.5 cursor-pointer"
                >
                  Book a Visit
                </button>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="group inline-flex items-center gap-3 py-2 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
                >
                  <span className="link-line pb-1">See what we do</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Layer 3: craft copy (the title travels sideways, the copy rises) ---------- */}
        {CHARACTERS.map((c, i) => {
          const d = i + 1 - a;
          const o = clamp(1 - Math.abs(d) * 2.2);
          if (o <= 0) return null;
          return (
            <div
              key={c.key}
              className={`absolute z-10 ${
                mobile
                  ? "inset-x-0 bottom-0 px-6 pb-8 pt-20 bg-gradient-to-t from-brand-ivory via-brand-ivory/90 to-transparent text-center items-center"
                  : "left-[max(3rem,calc((100vw-1280px)/2+3rem))] top-[54%] max-w-[min(500px,38vw)] items-start"
              } flex flex-col gap-4`}
              style={{
                opacity: o,
                transform: mobile ? `translateY(${d * 30}px)` : `translateY(calc(-50% + ${d * 60}px))`,
                pointerEvents: o > 0.6 ? "auto" : "none",
              }}
            >
              <div className="flex items-center gap-4">
                <span className="block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />
                <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant tabular-nums">
                  {c.index} / {String(N).padStart(2, "0")}
                </span>
              </div>
              <h2
                className="font-brand-display text-brand-mulberry-wine text-[34px] md:text-[48px] lg:text-[min(60px,4.3vw)] leading-[1.05] tracking-[-0.01em] will-change-transform"
                style={{ transform: `translate3d(${d * -18}vw, 0, 0)` }}
              >
                {c.title}
              </h2>
              <p className="font-brand-body text-[15px] md:text-base leading-[1.7] text-brand-on-surface-variant max-w-[420px]">{c.copy}</p>
              <a href="#services" className="group inline-flex items-center gap-3 max-lg:relative max-lg:after:absolute max-lg:after:-inset-y-3 max-lg:after:-inset-x-2 max-lg:after:content-[''] font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine">
                <span className="link-line pb-1">Explore the menu</span>
                <ArrowRight className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
              </a>
            </div>
          );
        })}

        {/* ---------- Chapter rail ---------- */}
        <nav
          aria-label="Hero chapters"
          /* waits for the story to start, so nothing sits over the group portrait */
          style={{ opacity: introOut, visibility: introOut > 0.05 ? undefined : "hidden" }}
          className="hidden lg:flex absolute z-20 right-[max(2rem,calc((100vw-1280px)/2+3rem))] top-1/2 -translate-y-1/2 flex-col gap-4"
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
                  className={`font-brand-eyebrow text-[11px] tracking-[0.16em] uppercase transition-all duration-500 ${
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
    </>
  );
}

/* ===========================================================================
 * Phones only (below md): the cover of the story, in normal flow above the stage.
 * Navigation, then the photography, then the words, each with room of its own.
 * Two portraits instead of five: Hair leads on a blush studio plate, Grooming
 * supports on a smaller print laid over its corner, clear of her face. Skin and
 * Bridal are met one at a time in the story that follows.
 * The cut-outs are framed like photographs: each plate crops its picture at the
 * sides and base, so no cut-out edge is ever left floating on the page.
 * ========================================================================= */
function PhoneCover({ onBook, onExplore }: { onBook: () => void; onExplore: () => void }) {
  const [lead, support] = [CHARACTERS[0], CHARACTERS[3]];
  /* same candidates as the stage, so each picture is fetched once */
  const sizes = "(max-width: 1023px) 95vw, 48vw";
  return (
    <header className="md:hidden bg-brand-ivory overflow-x-clip">
      {/* ---------- Photography ---------- */}
      <div className="pt-[100px] px-5 min-[360px]:px-6">
        <div className="relative mx-auto w-full max-w-[420px] aspect-[100/126] min-[360px]:aspect-[100/128] min-[390px]:aspect-[100/130]">
          {/* lead portrait */}
          <div className="frame-in absolute right-0 top-0 w-[84%] h-[87%] overflow-hidden bg-brand-champagne-blush">
            <div className="absolute inset-0 bg-[radial-gradient(75%_75%_at_88%_52%,var(--color-brand-ivory)_30%,transparent_100%)]" aria-hidden="true" />
            <div
              className="settle absolute left-[-8%] top-[8%] w-[114%] min-[390px]:left-[-7%] min-[390px]:top-[9%] min-[390px]:w-[112%]"
              style={{ aspectRatio: `${lead.w} / ${lead.h}` }}
            >
              <Image src={lead.src} alt={lead.alt} fill preload sizes={sizes} className="object-cover" />
            </div>
          </div>
          {/* supporting portrait: a smaller print, set off by an ivory mount */}
          <div className="frame-in [--frame-delay:520ms] absolute left-0 bottom-0 w-[38%] h-[37%] min-[390px]:w-[39%] min-[390px]:h-[38%] overflow-hidden bg-brand-champagne-blush shadow-[0_0_0_6px_var(--color-brand-ivory)]">
            <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_45%_30%,rgba(248,246,242,0.7),transparent_70%)]" aria-hidden="true" />
            <div className="settle absolute left-[-12%] top-[9%] w-[124%]" style={{ aspectRatio: `${support.w} / ${support.h}` }}>
              <Image src={support.src} alt={support.alt} fill loading="eager" sizes={sizes} className="object-cover" />
            </div>
          </div>
          {/* credit line, in the margin the plates leave free */}
          <p
            className="hero-rise absolute right-0 bottom-0 h-[13%] w-[56%] flex items-center justify-end gap-3 font-brand-eyebrow text-[10px] tracking-[0.18em] uppercase text-brand-on-surface-variant"
            style={{ animationDelay: "900ms" }}
            aria-hidden="true"
          >
            <span className="block h-px w-6 bg-brand-eucalyptus" />
            <span className="whitespace-nowrap">Four specialities</span>
          </p>
        </div>
      </div>

      {/* ---------- Words ---------- */}
      <div className="mx-auto max-w-[468px] px-5 min-[360px]:px-6 pt-10 pb-16 min-[390px]:pt-12 min-[390px]:pb-20">
        <p className="hero-rise font-brand-eyebrow text-[11px] tracking-[0.2em] uppercase text-brand-on-surface-variant" style={{ animationDelay: "350ms" }}>
          Services · Bodakdev
        </p>
        <h1
          className="hero-rise mt-4 font-brand-display text-brand-mulberry-wine text-[32px] min-[360px]:text-[36px] min-[390px]:text-[40px] leading-[1.08] tracking-[-0.01em] text-balance"
          style={{ animationDelay: "450ms" }}
        >
          Find what suits you.
        </h1>
        <p className="hero-rise mt-5 max-w-[34ch] font-brand-body text-base leading-[1.65] text-brand-on-surface-variant" style={{ animationDelay: "550ms" }}>
          Hair, skin, bridal and grooming. Browse the menu and build your visit.
        </p>
        <div className="hero-rise mt-9 flex flex-col items-start gap-4" style={{ animationDelay: "650ms" }}>
          <button
            type="button"
            onClick={onBook}
            className="btn-sweep w-full min-h-[54px] inline-flex items-center justify-center rounded-[1px] bg-brand-mulberry-wine text-brand-champagne-blush font-brand-label text-brand-label-lg uppercase px-8 cursor-pointer"
          >
            Book a Visit
          </button>
          <button
            type="button"
            onClick={onExplore}
            className="group min-h-11 inline-flex items-center gap-3 font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
          >
            <span className="link-line pb-1">See what we do</span>
            <ArrowDown className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
