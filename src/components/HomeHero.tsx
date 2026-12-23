"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, HAIRLINE } from "@/components/icons";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";

/* ===========================================================================
 * Home hero — two stages on one sticky ivory stage.
 *   stage 0 → the opening: the headline and actions on the left, one tall
 *             portrait on the right. Nothing else competes with them.
 *   stage 1 → one scroll later the headline fades away and the other three
 *             guests deal out from behind the portrait into four arches, each with its craft, a line
 *             of copy and a link. Then the page scrolls on normally.
 * One wheel notch / swipe / arrow key glides between the stages (same feel
 * as the /services story); a scrollbar drag scrubs it.
 *
 * Performance: React renders only when the viewport changes. looks() describes any moment
 * of the sequence in transform and opacity alone. A glide hands those to the compositor
 * as ready-made keyframes, so it stays smooth even while the main thread is busy; a
 * scrollbar drag writes them directly.
 * ========================================================================= */

const GUESTS = [
  {
    key: "hair",
    index: "01",
    title: "Hair Artistry",
    copy: "Cuts shaped to your face, colour with real depth and blow-dries built to last.",
    src: "/images/models/hair-v3.png",
    alt: "Model with long, glossy dark waves",
    ar: 829 / 1100,
    face: [0.52, 0.3], // centre of the face within the cut-out (x, y)
    ground: "var(--color-brand-champagne-blush)",
  },
  {
    key: "bridal",
    index: "02",
    title: "Bridal & Occasion",
    copy: "HD makeup that still looks like skin, and updos that hold to the last dance.",
    src: "/images/models/bridal-v3.png",
    alt: "Bride with HD makeup, a sculpted chignon and gold jhumkas",
    ar: 746 / 1100,
    face: [0.36, 0.33],
    ground: "var(--color-brand-champagne-blush)",
  },
  {
    key: "men",
    index: "03",
    title: "Grooming for Men",
    copy: "Tailored cuts, beard sculpting and hot-towel finishes. Sharp, simple, done right.",
    src: "/images/models/men-v3.png",
    alt: "Male model with a textured quiff, taper fade and sculpted beard",
    ar: 828 / 1100,
    face: [0.42, 0.34],
    ground: "var(--color-brand-eucalyptus)",
  },
  {
    /* the focal portrait: direct gaze, the one large panel of the opening spread */
    key: "skin",
    index: "04",
    title: "Skin & Nails",
    copy: "Botanical facials for calm, glowing skin, and gel nails that go the distance.",
    src: "/images/models/skin-v3.png",
    alt: "Model with dewy, luminous skin and a blush-pink manicure",
    ar: 773 / 1100,
    face: [0.4, 0.37],
    ground: "var(--color-brand-champagne-blush)",
  },
];

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const GLIDE_MS = 1100;
const SCROLL_EVERY_MS = 100;
const glideY = (from: number, to: number, k: number) => from + (to - from) * easeInOut(k);
const sine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

/* Stage 0 has no feathering at all: every figure is cropped cleanly by her panel. On the
   way to the arches her foot and sides soften into the panel's flat ground. These veils of
   the ground colour give the same picture as an animated mask, but only have to scale and fade. */
const veil = (pct: number) => `color-mix(in srgb, var(--ground) ${pct}%, transparent)`;
const FOOT_VEIL = `linear-gradient(to top, ${veil(100)} 7.5%, ${veil(70)} 32.5%, ${veil(25)} 65%, ${veil(0)})`;
const sideVeil = (to: "left" | "right") => `linear-gradient(to ${to}, ${veil(100)}, ${veil(0)})`;
const FOOT = "40%"; // share of the figure's height that softens
const SIDE = "16%"; // share of her width that softens on each side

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
    const top0 = 92;
    const focal = { left: 20, top: top0, width: W - 40, height: Math.max(140, H - bandH - 8 - top0) };
    GUESTS.forEach((g) => {
      pa.push(focal);
      /* phones crop in on the face; tablets show the whole head and the hand */
      const fill = W < 640 ? 1.2 : 1.02;
      const fh = (focal.width * fill) / g.ar;
      a.push(stand(focal, g, fill, Math.min(0.4, (g.face[1] * fh) / focal.height)));
    });

    /* stage 1: a 2×2 arch gallery, the right column dropped a half step */
    const padX = 20;
    const gap = 14;
    const cw = (W - 2 * padX - gap) / 2;
    const headingH = W < 360 ? 98 : 70; // the heading takes two lines on the narrowest phones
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

type Layout = ReturnType<typeof layout>;

/* The fixed boxes a panel is built from. `inner` stays tall enough at the narrowest width. */
function panelBox(L: Layout, i: number) {
  const P0 = L.pa[i];
  const P1 = L.arch[i];
  const height = Math.max(P0.height, P1.height);
  return { width: Math.max(P0.width, P1.width), height, inner: Math.ceil(height * Math.max(1, P0.width / P1.width)) };
}

type Parts = Record<"panel" | "arch" | "figure" | "foot" | "left" | "right" | "line", HTMLElement>;
const parts = (panel: HTMLElement): Parts => {
  const get = (n: string) => panel.querySelector<HTMLElement>(`[data-part="${n}"]`)!;
  return { panel, arch: get("arch"), figure: get("figure"), foot: get("foot"), left: get("left"), right: get("right"), line: get("line") };
};

type Cast = {
  intro: HTMLElement;
  index: HTMLElement;
  heading: HTMLElement;
  copies: HTMLElement[];
  figures: Parts[];
};
type Look = { el: HTMLElement; opacity?: number; transform?: string };

/* Everything that depends on progress t for one portrait: panel (k = 0) → arch (k = 1) */
function pose(L: Layout, i: number, t: number) {
  const k = sine(clamp((t - i * 0.04) / 0.88)); // a gentle cascade: each starts a beat after the one before
  const P0 = L.pa[i];
  const P1 = L.arch[i];
  const width = lerp(P0.width, P1.width, k);
  const height = lerp(P0.height, P1.height, k);
  return {
    k,
    width,
    height,
    left: lerp(P0.left, P1.left, k),
    top: lerp(P0.top, P1.top, k),
    r: lerp(2, width / 2, k), // square editorial panel → arch
    s: width / P0.width,
    drop: panelBox(L, i).height - height, // the outer box hangs from the panel's foot
    line: clamp((k - 0.35) / 0.5),
  };
}

/* The copy's timing: the headline leaves early, the arches' copy arrives late */
function copyAt(t: number) {
  const introOut = sine(clamp(t * 2.2));
  const textIn = sine(clamp((t - 0.55) / 0.4));
  return { introOut, textIn, copy: (i: number) => clamp(textIn * 1.4 - i * 0.12) };
}

/* One moment of the sequence, in compositor-only properties. The order never changes. */
function looks(c: Cast, L: Layout, t: number): Look[] {
  const { introOut, textIn, copy } = copyAt(t);
  const lift = (el: HTMLElement, opacity: number, y: number): Look => ({ el, opacity, transform: `translate3d(0, ${y}px, 0)` });
  const out = [
    lift(c.intro, 1 - introOut, introOut * -30),
    { el: c.index, opacity: 1 - introOut },
    lift(c.heading, textIn, (1 - textIn) * 24),
    ...c.copies.map((el, i) => lift(el, copy(i), (1 - copy(i)) * 20)),
  ];
  c.figures.forEach((f, i) => {
    const { k, left, top, s, drop, line } = pose(L, i, t);
    const A = L.a[i];
    const B = L.b[i];
    const h = lerp(A.h, B.h, k);
    const w = h * GUESTS[i].ar;
    const edge = lineEdge(L);
    out.push(
      /* the three behind the portrait appear as they leave it */
      { el: f.panel, opacity: i === 3 ? 1 : clamp(k * 5), transform: `translate3d(${left}px, ${top - drop}px, 0)` },
      { el: f.arch, transform: `translate3d(0, ${drop}px, 0) scale(${s})` },
      { el: f.figure, transform: `translate3d(${(lerp(A.cx, B.cx, k) - w / 2 - left) / s}px, ${(lerp(A.by, B.by, k) - h - top) / s}px, 0) scale(${h / A.h / s})` },
      { el: f.foot, opacity: k, transform: `scaleY(${k})` },
      { el: f.left, transform: `scaleX(${k})` },
      { el: f.right, transform: `scaleX(${k})` },
      { el: f.line, opacity: line, transform: `translate3d(${edge}px, ${drop + edge}px, 0)` },
    );
  });
  return out;
}
const lineEdge = (L: Layout) => (L.mobile ? 5 : 8);

/* The few things the compositor cannot carry: corner radii, the hairline's size (a 1px line
   cannot be scaled without changing weight) and what is interactive */
function details(c: Cast, L: Layout, t: number) {
  const { introOut, textIn, copy } = copyAt(t);
  setLive(c.intro, introOut <= 0.5);
  setLive(c.heading, textIn > 0.6, textIn < 0.5);
  c.copies.forEach((el, i) => setLive(el, copy(i) > 0.6, copy(i) < 0.5));
  c.figures.forEach((f, i) => {
    const { width, height, r, s, line } = pose(L, i, t);
    f.arch.style.borderRadius = `${r / s}px ${r / s}px 0 0`;
    if (line === 0) return;
    const edge = lineEdge(L);
    f.line.style.width = `${width - 2 * edge}px`;
    f.line.style.height = `${height - edge}px`;
    f.line.style.borderRadius = `${r}px ${r}px 0 0`;
  });
}
function setLive(el: HTMLElement, live: boolean, hidden?: boolean) {
  const pe = live ? "auto" : "none";
  if (el.style.pointerEvents !== pe) el.style.pointerEvents = pe;
  if (hidden !== undefined && el.getAttribute("aria-hidden") !== `${hidden}`) el.setAttribute("aria-hidden", `${hidden}`);
}

/* Draws the sequence for one layout; positions are scroll offsets */
type Player = {
  paint: (y: number) => void; // the whole picture, now
  detail: (y: number) => void; // only what a running glide does not carry
  play: (from: number, to: number) => Animation[];
  warm: () => void; // prepare the full glide while idle, so the gesture itself costs nothing
  stop: () => void;
};
const SAMPLES = 48; // keyframes per glide, about one every 23ms

export default function HomeHero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const copies = useRef<(HTMLDivElement | null)[]>([]);
  const glideRef = useRef<(anchor: number) => void>(() => {});
  /* W, H: the stage. band: real height of the stage-0 text, so the portrait sits right above it */
  const [vp, setVp] = useState<{ W: number; H: number; band: number } | null>(null);
  const L = useMemo(() => layout(vp?.W ?? 1440, vp?.H ?? 810, vp?.band ?? 0), [vp]);

  /* Scroll geometry, read only when a size changes and never while animating */
  const geo = useRef({ top: 0, travel: 1, span: 1, width: 0 });
  const playerRef = useRef<Player | null>(null);
  const gliding = useRef(false);

  useLayoutEffect(() => {
    const all = (list: (HTMLElement | null)[]) => list.filter((el) => el !== null);
    const cast: Cast = {
      intro: introRef.current!,
      index: indexRef.current!,
      heading: headingRef.current!,
      copies: all(copies.current),
      figures: all(panels.current).map(parts),
    };
    const at = (y: number) => {
      const { top, span } = geo.current;
      return clamp((clamp((y - top) / span) - 0.02) / 0.96); // linear: the glide already eases
    };
    let last = -1;
    let running: Animation[] = [];
    let idle = 0;
    const film = (from: number, to: number) => {
      const frames = Array.from({ length: SAMPLES + 1 }, (_, j) => looks(cast, L, at(glideY(from, to, j / SAMPLES))));
      return frames[0].map(({ el }, n) => {
        const keys = frames.map((f) => {
          const { opacity, transform } = f[n];
          return { ...(opacity !== undefined && { opacity }), ...(transform !== undefined && { transform }) };
        });
        return new KeyframeEffect(el, keys, { duration: GLIDE_MS, fill: "both" });
      });
    };
    let ready: { key: string; effects: KeyframeEffect[] } | null = null;
    const prepared = () => {
      const { top, travel, span } = geo.current;
      const key = `${top}/${travel}/${span}`;
      if (ready?.key !== key) ready = { key, effects: film(top, Math.round(top + travel)) };
      return ready.effects;
    };
    const stop = () => {
      running.forEach((a) => a.cancel());
      running = [];
    };
    const player: Player = {
      paint(y) {
        const t = at(y);
        if (t === last) return;
        last = t;
        for (const { el, opacity, transform } of looks(cast, L, t)) {
          if (opacity !== undefined) el.style.opacity = `${opacity}`;
          if (transform !== undefined) el.style.transform = transform;
        }
        details(cast, L, t);
      },
      detail: (y) => details(cast, L, at(y)),
      play(from, to) {
        const { top, travel } = geo.current;
        const end = Math.round(top + travel);
        const full = (from === top && to === end) || (from === end && to === top);
        /* the easing is symmetrical, so the way back is the same film in reverse */
        const effects = full ? prepared() : film(from, to);
        effects.forEach((e) => e.updateTiming({ direction: full && to < from ? "reverse" : "normal" }));
        const before = running;
        running = effects.map((e) => new Animation(e, document.timeline));
        running.forEach((a) => a.play());
        before.forEach((a) => a.cancel());
        last = -1;
        return running;
      },
      warm() {
        clearTimeout(idle);
        idle = window.setTimeout(() => !gliding.current && prepared(), 400);
      },
      stop,
    };
    playerRef.current = player;
    player.paint(window.scrollY);
    player.warm();
    return () => {
      clearTimeout(idle);
      stop();
    };
  }, [L]);

  /* Sizes → geometry and layout; scroll → paint */
  useLayoutEffect(() => {
    const section = ref.current!;
    const stage = stageRef.current!;
    const text = bandRef.current!;
    let frame = 0;
    const measure = () => {
      const W = window.innerWidth;
      /* the stage's own height (svh), so a phone's collapsing address bar never re-lays it out */
      const next = { W, H: stage.offsetHeight, band: text.offsetHeight };
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const g = geo.current;
      geo.current = {
        top: section.getBoundingClientRect().top + window.scrollY,
        travel,
        span: g.width === W && window.innerWidth < 1024 ? Math.min(g.span, travel) : travel,
        width: W,
      };
      setVp((v) => (v && v.W === next.W && v.H === next.H && v.band === next.band ? v : next));
    };
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (!gliding.current) playerRef.current?.paint(window.scrollY);
        });
    };
    const onResize = () => {
      measure();
      playerRef.current?.warm();
      onScroll();
    };
    measure();
    const ro = new ResizeObserver(onResize);
    ro.observe(stage);
    ro.observe(text);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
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
    let shownY = 0; // where the running glide is
    let lastWheelT = 0;
    let lastAbs = 0;
    let lastDir = 0;
    let gestureInHero = false;
    let touchY: number | null = null;
    let touchUsed = false; // this swipe already moved the stage

    const position = () => {
      const { top, travel } = geo.current;
      const y = window.scrollY;
      if (y < top - 2 || y > top + travel + 2) return null;
      return clamp((y - top) / travel) * LAST;
    };
    const glide = (anchor: number) => {
      cancelAnimationFrame(raf);
      const { top, travel } = geo.current;
      const from = animating ? shownY : window.scrollY;
      const to = Math.round(top + (travel * anchor) / LAST);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const player = playerRef.current;
      const run = reduced || from === to ? [] : (player?.play(from, to) ?? []);
      animating = gliding.current = true;
      current = anchor;
      let t0: number | null = null;
      let scrolledAt = 0;
      const step = (now: number) => {
        /* follow the compositor's own clock; it starts once the first frame is ready */
        if (!run.length) t0 = now - GLIDE_MS;
        else if (t0 === null && run[0].startTime !== null) t0 = Number(run[0].startTime);
        const k = t0 === null ? 0 : clamp((now - t0) / GLIDE_MS);
        const relaid = playerRef.current !== player; // the viewport changed mid-glide
        const y = relaid && k === 1 ? Math.round(geo.current.top + (geo.current.travel * anchor) / LAST) : glideY(from, to, k);
        shownY = y;
        /* The stage is pinned, so the scroll position is never seen moving: a few updates keep
           the scrollbar and header in step without waking every scroll listener each frame. */
        if (k === 1 || now - scrolledAt > SCROLL_EVERY_MS) {
          scrolledAt = now;
          window.scrollTo({ top: y, behavior: "instant" });
        }
        if (k < 1 && !relaid) player?.detail(y);
        else playerRef.current?.paint(y); // finished, or re-laid out mid-glide
        if (k < 1) {
          raf = requestAnimationFrame(step);
          return;
        }
        player?.stop();
        animating = gliding.current = false;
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
      /* mid-glide, swallow the extra push: native scrolling would fight the glide */
      if (target < 0 || target > LAST) return animating;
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
      touchY = e.touches.length === 1 ? e.touches[0].clientY : null;
      touchUsed = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null || e.touches.length > 1) return; // pinch-zoom stays native
      const hold = () => {
        if (e.cancelable) e.preventDefault();
      };
      /* the rest of a swipe that already moved the stage must not scroll the page as well */
      if (touchUsed) return hold();
      const dy = touchY - e.touches[0].clientY;
      if (dy === 0) return;
      const pos = position();
      if (pos === null && !animating) return;
      if (Math.abs(dy) > 28 && stepBy(dy > 0 ? 1 : -1)) {
        touchUsed = true;
        return hold();
      }
      /* hold the page still while the swipe is deciding, unless it is leaving the hero */
      const leaving = !animating && pos !== null && ((dy > 0 && pos > LAST - 0.05) || (dy < 0 && pos < 0.05));
      if (!leaving) hold();
    };
    const onTouchEnd = () => {
      touchY = null;
    };

    /* Wheel and touchmove must be able to cancel scrolling, which makes the browser wait for
       them. Listen only while the hero is near, so the rest of the page scrolls freely. */
    let listening = false;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("touchend", onTouchEnd);
        window.addEventListener("touchcancel", onTouchEnd);
      } else {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("touchcancel", onTouchEnd);
      }
    };
    const near = new IntersectionObserver(([e]) => listen(e.isIntersecting), { rootMargin: "50% 0px" });
    near.observe(ref.current!);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      gliding.current = false;
      near.disconnect();
      listen(false);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <section ref={ref} data-hero aria-label="NextGen Salon — hair, skin, bridal and grooming" className="relative bg-brand-surface" style={{ height: "200svh" }}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Measured layout: hidden until the viewport is known, so nothing jumps on load */}
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: vp ? 1 : 0 }}>
          {/* ---------- Stage-1 heading: editorial, left-aligned; intro + link on the right ---------- */}
          <div
            ref={headingRef}
            className="absolute flex items-end justify-between gap-10 will-change-[transform,opacity]"
            style={{
              top: L.head,
              left: L.sidePad,
              right: L.sidePad,
              opacity: 0,
              pointerEvents: "none",
            }}
            aria-hidden="true"
          >
            <div>
              <span className="flex items-center gap-3 font-brand-eyebrow text-[11px] sm:text-brand-eyebrow max-sm:tracking-[0.16em] uppercase text-brand-on-surface-variant whitespace-nowrap">
                <span className="block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />
                Four specialities · One studio
              </span>
              <h2 className="mt-2 lg:mt-3 font-brand-display text-brand-mulberry-wine text-[28px] lg:text-[44px] leading-[1.05] tracking-[-0.01em]">
                Start with <span className="text-brand-wine-80">what you came for.</span>
              </h2>
            </div>
            {!L.mobile && (
              <div className="flex flex-col items-start gap-4 max-w-[340px] pb-1">
                <p className="font-brand-body text-[16px] leading-[1.65] text-brand-on-surface-variant">
                  Come for one thing or book the lot. Either way, the visit is planned around you.
                </p>
                <a href="/services" className="group inline-flex items-center gap-3 font-brand-label text-brand-label-md uppercase text-brand-mulberry-wine">
                  <span className="link-line pb-0.5">All services</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* ---------- The four portraits: each a panel that reshapes into her arch ----------
              Sizes are fixed per viewport; pose() reshapes the panel with nested clips:
              the outer box cuts the foot, the inner one scales to the width and rounds the top. */}
          {GUESTS.map((g, i) => {
            const box = panelBox(L, i);
            const focal = i === 3;
            return (
              <div
                key={g.key}
                ref={(el) => {
                  panels.current[i] = el;
                }}
                className="absolute left-0 top-0 will-change-[transform,opacity]"
                style={{ width: box.width, height: box.height, opacity: focal ? 1 : 0, zIndex: focal ? 1 : 0, "--ground": g.ground } as CSSProperties}
              >
                <div className="absolute inset-0 overflow-hidden hero-rise" style={{ animationDelay: `${250 + i * 110}ms` }}>
                  <div data-part="arch" className="absolute left-0 top-0 overflow-hidden origin-top-left will-change-transform" style={{ width: L.pa[i].width, height: box.inner }}>
                    <div className="absolute inset-0" style={{ background: "var(--ground)" }} />
                    <div data-part="figure" className="absolute left-0 top-0 origin-top-left will-change-transform" style={{ width: L.a[i].h * g.ar, height: L.a[i].h }}>
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        /* the opening portrait first; the other three only appear on scroll */
                        preload={focal}
                        loading={focal ? undefined : "eager"}
                        fetchPriority={focal ? "high" : "low"}
                        sizes={focal ? "(max-width: 1023px) calc(120vw - 48px), 40vw" : "(max-width: 1024px) 60vw, 34vw"}
                        className="object-contain object-bottom"
                      />
                      <div data-part="foot" className="absolute inset-x-0 bottom-0 origin-bottom will-change-[transform,opacity]" style={{ height: FOOT, background: FOOT_VEIL, opacity: 0 }} />
                      <div data-part="left" className="absolute inset-y-0 -left-px origin-left will-change-transform" style={{ width: SIDE, background: sideVeil("right"), transform: "scaleX(0)" }} />
                      <div data-part="right" className="absolute inset-y-0 -right-px origin-right will-change-transform" style={{ width: SIDE, background: sideVeil("left"), transform: "scaleX(0)" }} />
                    </div>
                  </div>
                  {/* fine ivory inner hairline, drawn in as the arch forms */}
                  <div
                    data-part="line"
                    aria-hidden="true"
                    className="absolute left-0 top-0 border border-b-0 border-brand-ivory/70 pointer-events-none will-change-[transform,opacity] [contain:strict]"
                    style={{ opacity: 0 }}
                  />
                </div>
              </div>
            );
          })}

          {/* ---------- Stage-1 copy under each guest ---------- */}
          {GUESTS.map((g, i) => {
            const slot = L.text[i];
            return (
              <div
                key={g.key}
                ref={(el) => {
                  copies.current[i] = el;
                }}
                className="absolute z-10 flex flex-col items-start text-left will-change-[transform,opacity]"
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: slot.width,
                  opacity: 0,
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              >
                <span className="font-brand-eyebrow text-[11px] lg:text-brand-eyebrow uppercase text-brand-wine-80 tabular-nums">{g.index}</span>
                <h3 className="mt-0.5 lg:mt-1 font-brand-display text-brand-mulberry-wine text-[19px] lg:text-[24px] xl:text-[27px] leading-[1.15]">{g.title}</h3>
                {!L.mobile && <p className="mt-2 font-brand-body text-[15px] leading-[1.6] text-brand-on-surface-variant">{g.copy}</p>}
                <a
                  href="/services"
                  className="group mt-0 lg:mt-3 max-lg:py-2 inline-flex items-center gap-2 font-brand-label text-[11px] lg:text-brand-label-md uppercase text-brand-mulberry-wine"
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
          ref={introRef}
          className="absolute inset-x-0 bottom-0 z-10 pt-12 will-change-[transform,opacity] bg-gradient-to-t from-brand-surface via-brand-surface/95 to-brand-surface/0 lg:top-[128px] lg:bottom-[112px] lg:pt-0 lg:bg-none"
        >
          <div ref={bandRef} className="max-w-[1280px] mx-auto px-5 lg:px-12 pb-8 lg:pb-0 lg:h-full lg:flex lg:items-center">
            <div className="lg:w-[54%]">
              <div className="hero-rise" style={{ animationDelay: "150ms" }}>
                <span className="flex items-center gap-3 font-brand-eyebrow text-[11px] sm:text-brand-eyebrow max-sm:tracking-[0.16em] uppercase text-brand-on-surface-variant whitespace-nowrap">
                  <span className="block h-px w-8 max-[374px]:hidden bg-brand-eucalyptus" aria-hidden="true" />
                  Hair &amp; Beauty · Bodakdev
                </span>
                <h1 className="mt-3 lg:mt-6 font-brand-display text-brand-mulberry-wine text-[30px] sm:text-[40px] lg:text-[clamp(40px,min(4.5vw,8.4svh),70px)] leading-[1.06] tracking-[-0.01em] text-balance">
                  Come as you are. Leave looking like you mean it.
                </h1>
              </div>
              <div className="mt-5 lg:mt-8 hero-rise" style={{ animationDelay: "350ms" }}>
                <p className="hidden sm:block max-w-[460px] font-brand-body text-[16px] lg:text-[17px] leading-[1.7] text-brand-on-surface-variant">
                  Hair, skin, bridal and grooming under one roof in Bodakdev. Tell us what you&rsquo;re after and we&rsquo;ll shape it to suit you.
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
                    className="group inline-flex items-center gap-3 max-lg:relative max-lg:after:absolute max-lg:after:-inset-y-3 max-lg:after:-inset-x-2 max-lg:after:content-[''] font-brand-label text-brand-label-lg uppercase text-brand-mulberry-wine cursor-pointer"
                  >
                    <span className="link-line pb-1">See what we do</span>
                    <ArrowDown className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Stage-0 craft index: one quiet line under the spread (laptops) ---------- */}
        <div
          ref={indexRef}
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-9 pointer-events-none will-change-[opacity]"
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
