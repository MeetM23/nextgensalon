"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BrandWhatsapp, Check, Search, useIconPress } from "@/components/icons";
import { TREATMENTS, type Gender, type Treatment } from "@/components/site/treatments";

/* ===========================================================================
 * Treatment menu — Women / Men tabs, category chips, search, a filter panel
 * (sort, quick tags), WhatsApp enquiry and "Add to visit". The treatments
 * themselves live in site/treatments.ts.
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
    ? `Hello NextGen Salon, I'd like to know more about "${names[0]}" — pricing and availability, please.`
    : `Hello NextGen Salon, I'd like to plan a visit for:\n${names.map((n) => `• ${n}`).join("\n")}\nCould you share pricing and availability?`;

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <BrandWhatsapp className={className} strokeWidth={1.3} aria-hidden="true" />
  );
}

/* ---------- Filter definitions ---------- */
type SortKey = "curated" | "name";

const SORTS: Array<{ key: SortKey; label: string }> = [
  { key: "curated", label: "Menu order" },
  { key: "name", label: "A to Z" },
];

/* ---------- Class recipes ---------- */
const LABEL = "font-brand-eyebrow text-brand-label-md uppercase";
const HAIR = "border-brand-mulberry-wine/15";
const PANEL_LABEL = "font-brand-eyebrow text-brand-label-md uppercase text-brand-on-surface-variant";
const CHIP =
  "shrink-0 whitespace-nowrap px-3.5 py-2.5 font-brand-eyebrow text-brand-label-md uppercase transition-colors duration-300 cursor-pointer";
const OPTION =
  "px-3.5 py-2 font-brand-body text-[14px] border transition-colors duration-300 cursor-pointer whitespace-nowrap";
const optionState = (on: boolean) =>
  on
    ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush"
    : "bg-transparent border-brand-mulberry-wine/25 text-brand-mulberry-wine hover:border-brand-mulberry-wine";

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
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>("curated");
  const [tags, setTags] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(
    () => ({
      Women: TREATMENTS.filter((t) => t.gender === "Women").length,
      Men: TREATMENTS.filter((t) => t.gender === "Men").length,
    }),
    []
  );

  const ofGender = useMemo(() => TREATMENTS.filter((t) => t.gender === gender), [gender]);
  const categories = useMemo(() => ["All", ...new Set(ofGender.map((t) => t.category))], [ofGender]);
  const quickTags = useMemo(() => [...new Set(ofGender.flatMap((t) => t.tags))], [ofGender]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ofGender.filter(
      (t) =>
        (category === "All" || t.category === category) &&
        (tags.length === 0 || t.tags.some((tag) => tags.includes(tag))) &&
        (!q || `${t.name} ${t.category} ${t.description} ${t.tags.join(" ")} ${t.options?.join(" ") ?? ""}`.toLowerCase().includes(q))
    );
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [ofGender, category, query, sort, tags]);

  const activeFilters = (sort !== "curated" ? 1 : 0) + tags.length;

  const switchGender = (g: Gender) => {
    setGender(g);
    setCategory("All");
    setTags([]);
  };

  const resetFilters = () => {
    setSort("curated");
    setTags([]);
  };

  const resetAll = () => {
    resetFilters();
    setCategory("All");
    setQuery("");
  };

  /* ---------- Slider state ---------- */
  const scroller = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);
  const sliderKey = `${gender}|${category}|${query}|${sort}|${tags.join(",")}|${expanded}`;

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
              Add what you like to your visit, or ask about any treatment on WhatsApp. Every one starts with a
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
                  <span
                    className={`min-w-6 h-6 px-1.5 rounded-full inline-flex items-center justify-center font-brand-body text-[11px] tracking-normal tabular-nums ${
                      active ? "bg-brand-eucalyptus text-brand-mulberry-wine" : "bg-brand-mulberry-wine/10 text-brand-mulberry-wine"
                    }`}
                  >
                    {counts[g]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Toolbar: categories · search · filters */}
        <div className={`reveal mt-12 pb-5 border-b ${HAIR} flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6`}>
          <div className="flex-1 min-w-0 flex flex-nowrap gap-0.5 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 lg:flex-wrap lg:overflow-visible" role="group" aria-label="Category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
                className={`${CHIP} ${c === category ? "bg-brand-mulberry-wine text-brand-champagne-blush" : "text-brand-on-surface-variant hover:text-brand-mulberry-wine"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-stretch gap-3 shrink-0">
            <label className="relative flex-1 lg:flex-none lg:w-[250px]">
              <span className="sr-only">Search treatments</span>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-wine-80" strokeWidth={1.3} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments…"
                className="w-full h-full min-h-11 bg-transparent border border-brand-mulberry-wine/25 pl-11 pr-4 font-brand-body text-[15px] text-brand-mulberry-wine placeholder:text-brand-wine-80 focus:outline-none focus:border-brand-mulberry-wine transition-colors"
              />
            </label>
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="menu-filters"
              onClick={() => setFiltersOpen((o) => !o)}
              className={`inline-flex items-center gap-2.5 px-6 ${LABEL} font-semibold bg-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80 transition-colors duration-300 cursor-pointer`}
            >
              Filters
              {activeFilters > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-eucalyptus text-brand-mulberry-wine font-brand-body text-[11px] tracking-normal inline-flex items-center justify-center">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filter panel */}
        {filtersOpen && (
          <div id="menu-filters" className={`fade-swap mt-5 px-6 py-6 md:px-7 border ${HAIR} flex flex-col gap-6`}>
            <div className="flex flex-wrap gap-x-12 gap-y-6">
              <div className="flex flex-col gap-3">
                <label htmlFor="menu-sort" className={`${PANEL_LABEL} mb-3`}>Sort By</label>
                <select
                  id="menu-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="field-select min-w-[220px] bg-transparent border border-brand-mulberry-wine/25 pl-3.5 pr-9 py-2 font-brand-body text-[14px] text-brand-mulberry-wine cursor-pointer focus:outline-none focus:border-brand-mulberry-wine"
                  style={{ backgroundPosition: "right 12px center" }}
                >
                  {SORTS.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <fieldset className="flex flex-col gap-3">
                <legend className={`${PANEL_LABEL} mb-3`}>Quick Tags</legend>
                <div className="flex flex-wrap gap-2">
                  {quickTags.map((tag) => {
                    const on = tags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setTags((list) => (on ? list.filter((x) => x !== tag) : [...list, tag]))}
                        className={`${OPTION} ${optionState(on)}`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="flex items-center gap-6 shrink-0">
                <span className="font-brand-body text-sm text-brand-on-surface-variant tabular-nums">
                  {results.length} {results.length === 1 ? "treatment" : "treatments"}
                </span>
                <button type="button" onClick={resetFilters} className={`${LABEL} text-brand-mulberry-wine link-line pb-1 cursor-pointer`}>
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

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
                  {expanded ? "Collapse menu" : `View full menu (${results.length})`}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={`mt-8 py-16 flex flex-col items-center text-center gap-4 border ${HAIR}`}>
            <p className="font-brand-headline text-[24px] text-brand-mulberry-wine">Nothing matches that yet.</p>
            <p className="font-brand-body text-[15px] text-brand-on-surface-variant">Try a different word, or clear the filters.</p>
            <button type="button" onClick={resetAll} className={`${LABEL} text-brand-mulberry-wine link-line pb-1 cursor-pointer`}>
              Clear all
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
      className={`group flex flex-col ${surface} border p-6 transition-colors duration-500 ${
        slide ? "snap-start shrink-0 w-[86%] sm:w-[calc((100%-20px)/2)] xl:w-[calc((100%-40px)/3)]" : ""
      } ${added ? "border-brand-mulberry-wine" : "border-transparent hover:border-brand-mulberry-wine/30"}`}
    >
      <div className="flex gap-4">
        {/* Arch thumbnail — echoes the studio's arched mirrors */}
        <div className="relative w-14 h-[72px] shrink-0 overflow-hidden rounded-t-full bg-brand-mulberry-wine/10">
          <Image src={t.image} alt="" fill sizes="56px" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
        </div>
        <div className="min-w-0 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-brand-eyebrow text-[11px] tracking-[0.16em] uppercase text-brand-mulberry-wine">
              {t.gender}
            </span>
            <span className="font-brand-eyebrow text-[11px] tracking-[0.16em] uppercase text-brand-on-surface-variant">· {t.category}</span>
          </div>
          <h3 className="font-brand-headline text-[22px] leading-[1.2] text-brand-mulberry-wine">{t.name}</h3>
        </div>
      </div>

      <p className="mt-4 font-brand-body text-[15px] leading-[1.6] text-brand-on-surface-variant">
        {t.description}
      </p>

      {/* Hair lengths, areas or finishes this treatment comes in */}
      {t.options && (
        <details className="mt-3 font-brand-body text-[14px] leading-[1.6] text-brand-on-surface-variant">
          <summary className="w-fit py-1.5 text-brand-mulberry-wine underline underline-offset-4 decoration-brand-mulberry-wine/30 hover:decoration-brand-mulberry-wine cursor-pointer">
            {t.detail}
          </summary>
          <ul className="pt-2 list-disc pl-4 marker:text-brand-eucalyptus">
            {t.options.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </details>
      )}

      {/* Narrow cards (phones, 2-up tablets): detail + Enquire share a row and the
          Add button takes its own full-width row; wide cards keep one row. */}
      <div className="@container mt-auto pt-5">
        <div className={`pt-4 border-t ${HAIR} flex flex-wrap items-center gap-x-2 gap-y-3`}>
          {t.detail && !t.options && (
            <span className="font-brand-body text-[14px] text-brand-on-surface-variant whitespace-nowrap">{t.detail}</span>
          )}
            <a
              href={whatsappLink(enquiryMessage([t.name]))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${t.name} on WhatsApp`}
              className="ml-auto shrink-0 inline-flex items-center gap-1.5 max-lg:min-h-11 pl-2 pr-0 @[20rem]:px-1.5 py-2 font-brand-label text-[11px] font-bold tracking-[0.14em] uppercase text-brand-mulberry-wine"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="link-line pb-0.5">Enquire</span>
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
    </article>
  );
}
