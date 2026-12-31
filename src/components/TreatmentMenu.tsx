"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BrandWhatsapp, Check, Search, useIconPress } from "@/components/icons";
import { MENU_GROUPS, TREATMENTS, type Gender, type Treatment } from "@/components/site/treatments";

/* ===========================================================================
 * Treatment menu — Women / Men tabs, six picture categories, a second row of
 * choices where a category needs it, search, WhatsApp enquiry and "Add to
 * visit". The treatments themselves live in site/treatments.ts.
 * Designed to fit one screen: cards sit in a single swipeable row, with an
 * option to expand into the full grid.
 * Brand: Eucalyptus only for the small counters (Wine text on it 5.4:1),
 * never as text on light surfaces.
 * ========================================================================= */

export const WHATSAPP_NUMBER = "918141388388";
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export const enquiryMessage = (names: string[]) =>
  names.length === 1
    ? `Hello, I would like to enquire about ${names[0]} at NextGen Salon.`
    : `Hello, I would like to enquire about these services at NextGen Salon:\n${names.map((n) => `• ${n}`).join("\n")}`;
/** The name alone is ambiguous: "Haircut" is on both menus */
export const enquiryName = (t: Treatment, option?: string) => `${t.name}${option ? `, ${option}` : ""} (${t.gender})`;

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <BrandWhatsapp className={className} strokeWidth={1.3} aria-hidden="true" />
  );
}

const search = (list: Treatment[], query: string) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((t) => {
    const text = `${t.name} ${t.category} ${t.description} ${t.tags.join(" ")} ${t.options?.join(" ") ?? ""}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
};

/* ---------- Class recipes ---------- */
const LABEL = "font-brand-eyebrow text-brand-label-md uppercase";
const HAIR = "border-brand-mulberry-wine/15";
const CHIP =
  "shrink-0 whitespace-nowrap px-4 py-2.5 border font-brand-body text-[15px] transition-colors duration-300 cursor-pointer";

/* Slider arrow button: hover plays the arrow, and each press replays it (touch included) */
function SlideButton({
  dir,
  onStep,
  disabled,
  className,
}: {
  dir: -1 | 1;
  onStep: (dir: -1 | 1) => void;
  disabled: boolean;
  className: string;
}) {
  const [iconRef, playIcon] = useIconPress();
  const ArrowIcon = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "More treatments" : "Previous treatments"}
      onClick={() => {
        onStep(dir);
        playIcon();
      }}
      disabled={disabled}
      className={className}
    >
      <ArrowIcon ref={iconRef} className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
    </button>
  );
}

export default function TreatmentMenu({
  itinerary,
  onToggle,
  tone = "blush",
}: {
  itinerary: string[];
  onToggle: (id: string) => void;
  /** the surface the menu sits on; its cards take the other one */
  tone?: "blush" | "ivory";
}) {
  const card = tone === "blush" ? "bg-brand-ivory" : "bg-brand-champagne-blush";
  const [gender, setGender] = useState<Gender>("Women");
  const [category, setCategory] = useState(MENU_GROUPS.Women[0].categories[0]);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const groups = MENU_GROUPS[gender];
  const group = groups.find((g) => g.categories.includes(category)) ?? groups[0];
  const ofGender = useMemo(() => TREATMENTS.filter((t) => t.gender === gender), [gender]);
  const searching = query.trim() !== "";

  /* A search looks through the whole women's or men's menu, whatever category is open */
  const results = useMemo(
    () => (searching ? search(ofGender, query) : ofGender.filter((t) => t.category === category)),
    [searching, ofGender, category, query],
  );
  /* Nothing here, but the other menu has it: "beard" typed under Women */
  const other: Gender = gender === "Women" ? "Men" : "Women";
  const elsewhere = useMemo(
    () => (searching && !results.length ? search(TREATMENTS.filter((t) => t.gender === other), query).length : 0),
    [searching, results, other, query],
  );

  const open = (c: string) => {
    setCategory(c);
    setQuery("");
    setExpanded(false);
  };
  const switchGender = (g: Gender) => {
    setGender(g);
    open(MENU_GROUPS[g][0].categories[0]);
  };

  /* ---------- Slider state ---------- */
  const scroller = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);
  const sliderKey = `${gender}|${category}|${query}|${expanded}`;

  const measure = () => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [sliderKey]);

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="services" className={`scroll-mt-[68px] ${tone === "blush" ? "bg-brand-champagne-blush" : "bg-brand-ivory"} py-20 md:py-28`}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Heading + Women / Men */}
        <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />
              <span className="font-brand-eyebrow text-brand-eyebrow uppercase text-brand-on-surface-variant">The Treatment Menu</span>
            </div>
            <h2 className="font-brand-display font-normal leading-[1.1] tracking-[-0.015em] text-[clamp(32px,3.9vw,54px)] text-brand-mulberry-wine text-balance">
              Build your visit.
            </h2>
            <p className="font-brand-body text-[16px] leading-[1.7] text-brand-on-surface-variant max-w-[520px] text-pretty">
              Pick a category, add what you like, or ask about any treatment on WhatsApp. Every one starts with a
              free consultation.
            </p>
          </div>

          <div className="self-start md:self-auto inline-flex p-1 border border-brand-mulberry-wine/25" role="tablist" aria-label="Menu">
            {(["Women", "Men"] as Gender[]).map((g) => {
              const active = g === gender;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchGender(g)}
                  className={`inline-flex items-center gap-3 px-6 py-3 ${LABEL} transition-colors duration-300 cursor-pointer ${
                    active ? "bg-brand-mulberry-wine text-brand-champagne-blush" : "text-brand-mulberry-wine hover:bg-brand-mulberry-wine/5"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1: what is it for? Six pictures, all in view */}
        <div className="reveal mt-12 grid grid-cols-3 lg:grid-cols-6 gap-x-3 sm:gap-x-5 gap-y-6" role="group" aria-label="Choose a category">
          {groups.map((g) => {
            const on = !searching && g === group;
            return (
              <button
                key={gender + g.label}
                type="button"
                aria-pressed={on}
                onClick={() => open(g.categories[0])}
                className="group/tile flex flex-col items-center gap-3 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-brand-mulberry-wine"
              >
                <span className={`relative block w-full aspect-[4/5] rounded-t-full overflow-hidden bg-brand-mulberry-wine/10 outline outline-offset-4 transition-[outline-color] duration-300 ${on ? "outline-brand-mulberry-wine" : "outline-transparent"}`}>
                  <Image src={g.image} alt="" fill sizes="(max-width: 1024px) 30vw, 190px" className="object-cover transition-transform duration-[1200ms] group-hover/tile:scale-105" />
                </span>
                <span className={`mt-1 px-2 py-1 font-brand-headline text-[17px] sm:text-[20px] leading-tight text-center transition-colors duration-300 ${on ? "bg-brand-mulberry-wine text-brand-champagne-blush" : "text-brand-mulberry-wine"}`}>{g.label}</span>
              </button>
            );
          })}
        </div>

        {/* Step 2: narrow it down, or search the whole menu */}
        <div className={`mt-10 pb-6 border-b ${HAIR} flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}>
          {searching ? (
            <p className="font-brand-body text-[16px] text-brand-mulberry-wine">
              {results.length} {results.length === 1 ? "match" : "matches"} in the {gender === "Women" ? "women\u2019s" : "men\u2019s"} menu
            </p>
          ) : group.categories.length > 1 ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label={`${group.label} categories`}>
              {group.categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={c === category}
                  onClick={() => open(c)}
                  className={`${CHIP} ${c === category ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush" : "border-brand-mulberry-wine/25 text-brand-mulberry-wine hover:border-brand-mulberry-wine"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          ) : (
            <p className="font-brand-headline text-[22px] text-brand-mulberry-wine">{category}</p>
          )}

          <label className="relative shrink-0 lg:w-[280px]">
            <span className="sr-only">Search treatments</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-wine-80" strokeWidth={1.3} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search the ${gender === "Women" ? "women\u2019s" : "men\u2019s"} menu`}
              className="w-full min-h-11 bg-transparent border border-brand-mulberry-wine/25 pl-11 pr-4 font-brand-body text-[16px] lg:text-[15px] text-brand-mulberry-wine placeholder:text-brand-wine-80 focus:outline-none focus:border-brand-mulberry-wine transition-colors"
            />
          </label>
        </div>

        {/* Results */}
        <p className="sr-only" aria-live="polite">
          {results.length} treatments shown
        </p>

        {results.length > 0 ? (
          <>
            <div className="relative mt-8">
              <div
                key={sliderKey}
                ref={scroller}
                onScroll={measure}
                className={
                  expanded
                    ? "fade-swap grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "fade-swap flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth -mx-6 px-6 md:mx-0 md:px-0"
                }
              >
                {results.map((t) => (
                  <TreatmentCard key={t.id} t={t} added={itinerary.includes(t.id)} onToggle={onToggle} slide={!expanded} surface={card} />
                ))}
              </div>

              {!expanded && (
                <>
                  <SlideButton dir={-1} onStep={page} disabled={!canPrev} className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-brand-surface border border-brand-mulberry-wine/25 text-brand-mulberry-wine items-center justify-center hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush transition-all duration-300 cursor-pointer disabled:opacity-0 disabled:pointer-events-none" />
                  <SlideButton dir={1} onStep={page} disabled={!canNext} className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-brand-surface border border-brand-mulberry-wine/25 text-brand-mulberry-wine items-center justify-center hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush transition-all duration-300 cursor-pointer disabled:opacity-0 disabled:pointer-events-none" />
                </>
              )}
            </div>

            {/* Slider footer */}
            <div className="mt-8 flex items-center justify-between gap-6">
              {!expanded && (canPrev || canNext) ? (
                <div className="flex items-center gap-4 flex-1 max-w-[320px]">
                  <span className="relative block flex-1 h-px bg-brand-mulberry-wine/15 overflow-hidden">
                    <span
                      className="absolute inset-y-0 left-0 bg-brand-mulberry-wine transition-[width] duration-300"
                      style={{ width: `${Math.max(12, progress * 100)}%` }}
                    />
                  </span>
                  <div className="flex md:hidden items-center gap-1">
                    <SlideButton dir={-1} onStep={page} disabled={!canPrev} className="p-2 text-brand-mulberry-wine disabled:opacity-30" />
                    <SlideButton dir={1} onStep={page} disabled={!canNext} className="p-2 text-brand-mulberry-wine disabled:opacity-30" />
                  </div>
                </div>
              ) : (
                <span className="font-brand-body text-sm text-brand-on-surface-variant">
                  {results.length} {results.length === 1 ? "treatment" : "treatments"}
                </span>
              )}
              {results.length > 3 && (
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  className={`${LABEL} max-lg:relative max-lg:after:absolute max-lg:after:-inset-y-3 max-lg:after:-inset-x-2 max-lg:after:content-[''] text-brand-mulberry-wine link-line pb-1 cursor-pointer shrink-0`}
                >
                  {expanded ? "Show less" : `Show all ${results.length}`}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={`mt-8 py-16 flex flex-col items-center text-center gap-4 border ${HAIR}`}>
            <p className="font-brand-headline text-[24px] text-brand-mulberry-wine">Nothing matches that yet.</p>
            <p className="font-brand-body text-[15px] text-brand-on-surface-variant">Try a different word, or browse by category.</p>
            {elsewhere > 0 && (
              <button
                type="button"
                onClick={() => {
                  setGender(other);
                  setCategory(MENU_GROUPS[other][0].categories[0]);
                  setExpanded(false);
                }}
                className={`${LABEL} min-h-11 px-6 py-3 bg-brand-mulberry-wine text-brand-champagne-blush cursor-pointer`}
              >
                See {elsewhere} in the {other === "Men" ? "men\u2019s" : "women\u2019s"} menu
              </button>
            )}
            <button type="button" onClick={() => setQuery("")} className={`${LABEL} text-brand-mulberry-wine link-line pb-1 cursor-pointer`}>
              Clear search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function TreatmentCard({
  t,
  added,
  onToggle,
  slide,
  surface,
}: {
  t: Treatment;
  added: boolean;
  onToggle: (id: string) => void;
  slide: boolean;
  surface: string;
}) {
  return (
    <article
      data-icon-trigger
      className={`group flex flex-col ${surface} border overflow-hidden transition-colors duration-500 ${
        slide ? "snap-start shrink-0 w-[86%] sm:w-[calc((100%-20px)/2)] xl:w-[calc((100%-40px)/3)]" : ""
      } ${added ? "border-brand-mulberry-wine" : "border-transparent hover:border-brand-mulberry-wine/30"}`}
    >
      <div className="relative w-full aspect-[5/4] overflow-hidden bg-brand-mulberry-wine/10">
        <Image src={t.image} alt="" fill sizes="(max-width: 640px) 86vw, (max-width: 1280px) 48vw, 390px" className="object-cover object-[50%_30%] transition-transform duration-[1200ms] group-hover:scale-105" />
      </div>

      <div className="flex-1 flex flex-col p-6">
      <h3 className="font-brand-headline text-[24px] leading-[1.2] text-brand-mulberry-wine">{t.name}</h3>
      <p className="mt-3 font-brand-body text-[16px] leading-[1.6] text-brand-on-surface-variant">{t.description}</p>
      {(t.options || t.detail) && (
        <p className="mt-3 font-brand-body text-[14px] leading-[1.6] text-brand-mulberry-wine">
          {t.options ? t.options.join(" · ") : t.detail}
        </p>
      )}

      {/* Narrow cards (phones, 2-up tablets): Enquire takes a row and the
          Add button takes its own full-width row; wide cards keep one row. */}
      <div className="@container mt-auto pt-5">
        <div className={`pt-4 border-t ${HAIR} flex flex-wrap items-center gap-x-2 gap-y-3`}>
            <a
              href={whatsappLink(enquiryMessage([enquiryName(t)]))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${t.name} on WhatsApp`}
              className="ml-auto shrink-0 inline-flex items-center gap-1.5 max-lg:min-h-11 pl-2 pr-0 @[20rem]:px-1.5 py-2 font-brand-label text-[11px] font-bold tracking-[0.14em] uppercase text-brand-mulberry-wine"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="link-line pb-0.5">Enquire now</span>
            </a>
          <button
            type="button"
            aria-pressed={added}
            aria-label={added ? `Remove ${t.name} from your visit` : `Add ${t.name} to your visit`}
            onClick={() => onToggle(t.id)}
            className={`w-full @[20rem]:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 max-lg:min-h-11 px-3.5 py-2.5 @[20rem]:py-2 border font-brand-label text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer ${
              added
                ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80"
                : "border-brand-mulberry-wine/40 text-brand-mulberry-wine hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush"
            }`}
          >
            {added ? (
              <>
                {/* state icon: draws in once when the treatment is added */}
                <Check className="w-3.5 h-3.5" strokeWidth={1.6} autoAnimated={false} play={added} aria-hidden="true" />
                Added
              </>
            ) : (
              <>+ Add to visit</>
            )}
          </button>
        </div>
      </div>
      </div>
    </article>
  );
}
