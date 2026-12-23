"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { Expand, HAIRLINE } from "@/components/icons";
import { CATEGORIES, LOOKS, type CategoryId, type Look } from "./data";
import Lightbox from "./Lightbox";
import { BODY, BTN_WINE, CONTAINER, H2 } from "./ui";

type Filter = CategoryId | "all";
const FILTERS: Array<{ id: Filter; label: string }> = [{ id: "all", label: "All" }, ...CATEGORIES];
const isCategory = (v: string | null): v is CategoryId => CATEGORIES.some((c) => c.id === v);

/** Reads the category from the URL, so filtered views can be linked and shared. */
export function GalleryFromUrl() {
  const value = useSearchParams().get("category");
  return <GalleryBrowser filter={isCategory(value) ? value : "all"} />;
}

function Tile({ look, onOpen, className = "", sizes, eager }: { look: Look; onOpen: () => void; className?: string; sizes: string; eager?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${look.title}`}
      data-cursor="View"
      className={`group relative block w-full overflow-hidden bg-brand-champagne-blush text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-mulberry-wine ${className}`}
    >
      <Image src={look.src} alt={look.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} style={{ objectPosition: look.position }} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
      {/* Caption: always there on touch, on hover or focus with a pointer */}
      <span className="absolute inset-x-0 bottom-0 pt-16 px-4 pb-4 md:px-5 md:pb-5 flex items-end justify-between gap-3 bg-gradient-to-t from-brand-mulberry-wine/90 to-transparent text-brand-surface transition-opacity duration-500 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="font-brand-headline text-[17px] md:text-[21px] leading-[1.2]">{look.title}</span>
        <Expand className="w-4 h-4 mb-1 shrink-0 hidden md:block" strokeWidth={HAIRLINE} aria-hidden="true" />
      </span>
    </button>
  );
}

export function GalleryBrowser({ filter: fromUrl }: { filter: Filter }) {
  /* Local state switches the view at once; the URL follows. Following the URL alone would
     run the page crossfade on every filter and swallow quick taps. */
  const [filter, setFilter] = useState(fromUrl);
  const [lastUrl, setLastUrl] = useState(fromUrl);
  if (fromUrl !== lastUrl) {
    setLastUrl(fromUrl);
    setFilter(fromUrl);
  }
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  /* Next.js hides a page on navigation instead of unmounting it: never come back to an open viewer */
  useLayoutEffect(() => () => setOpen(null), []);
  const looks = filter === "all" ? LOOKS : LOOKS.filter((l) => l.categories.includes(filter));
  const category = CATEGORIES.find((c) => c.id === filter);

  const select = (id: Filter) => {
    setOpen(null);
    setFilter(id);
    window.history.replaceState(null, "", id === "all" ? "/gallery" : `/gallery?category=${id}`);
  };

  return (
    <>
      <div className="sticky top-[68px] z-20 bg-brand-surface/90 backdrop-blur-md border-y border-brand-mulberry-wine/12">
        <div className={CONTAINER}>
          <div role="group" aria-label="Filter the gallery" className="flex gap-1 overflow-x-auto no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 py-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === filter}
                onClick={(e) => {
                  select(f.id);
                  e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
                }}
                className={`shrink-0 whitespace-nowrap px-3.5 py-3 font-brand-eyebrow text-brand-label-md uppercase transition-colors duration-300 cursor-pointer ${
                  f.id === filter ? "bg-brand-mulberry-wine text-brand-champagne-blush" : "text-brand-on-surface-variant hover:text-brand-mulberry-wine"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{looks.length} {looks.length === 1 ? "photograph" : "photographs"} shown</p>

      <div className={`${CONTAINER} py-10 md:py-16`}>
        {!category ? (
          <ul key="all" className="mosaic fade-swap grid grid-cols-2 grid-flow-dense gap-3">
            {looks.map((l, i) => {
              const wide = l.width > l.height;
              return (
                <li key={l.id} className={`unveil ${wide ? "col-span-2 aspect-[4/3]" : "aspect-[3/4]"} lg:aspect-auto ${l.tile}`}>
                  <Tile look={l} onOpen={() => setOpen(i)} className="h-full" eager={i < 2} sizes={wide ? "(max-width: 1024px) 100vw, 780px" : "(max-width: 1024px) 50vw, 480px"} />
                </li>
              );
            })}
          </ul>
        ) : (
          /* One craft at a time: its photographs beside a short note and a way to book */
          <div key={category.id} className="fade-swap grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <ul className={`grid grid-cols-2 gap-3 md:gap-4 self-start ${looks.length === 1 ? "lg:col-span-6" : "lg:col-span-8"}`}>
              {looks.map((l, i) => {
                const wide = l.width > l.height;
                return (
                  <li key={l.id} className={wide || looks.length === 1 || looks.some((x) => x.width > x.height) ? "col-span-2" : ""}>
                    <Tile look={l} onOpen={() => setOpen(i)} className={wide ? "aspect-[16/10]" : looks.length === 1 ? "aspect-[4/5]" : "aspect-[3/4]"} eager sizes="(max-width: 1024px) 100vw, 780px" />
                  </li>
                );
              })}
            </ul>
            <div className={`${looks.length === 1 ? "lg:col-span-6" : "lg:col-span-4"} lg:sticky lg:top-[168px] self-start flex flex-col items-start gap-5 lg:py-6`}>
              <h2 className={H2}>{category.heading ?? category.label}</h2>
              <p className={`${BODY} max-w-[420px]`}>{category.blurb}</p>
              <Link href={category.treatment ? `/book?treatment=${category.treatment}` : "/visit"} className={`${BTN_WINE} mt-2 px-8 py-4`}>
                {category.treatment ? "Book This Service" : "Plan Your Visit"}
              </Link>
            </div>
          </div>
        )}
        <p className="mt-10 font-brand-body text-[14px] leading-[1.6] text-brand-on-surface-variant">
          Photographs are styled with models to show the looks we create.
        </p>
      </div>

      {open !== null && looks[open] && <Lightbox looks={looks} index={open} onIndex={setOpen} onClose={close} />}
    </>
  );
}
