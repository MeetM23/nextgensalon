"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, HAIRLINE } from "@/components/icons";
import { LABEL } from "./ui";

/* The four crafts, as named on the home page */
const CRAFTS = [
  { title: "Hair Artistry", copy: "Cuts, colour, hair spas and smoothing, shaped around the way you wear your hair.", src: "/images/look-hair.jpg", href: "/gallery?category=hair" },
  { title: "Skin & Nails", copy: "Facials, masques and hand and foot rituals, with nails from soft neutrals to chrome.", src: "/images/photo-skin.jpg", href: "/gallery?category=skin" },
  { title: "Bridal & Occasion", copy: "HD and airbrush makeup, upstyles and saree draping for weddings and celebrations.", src: "/images/photo-bridal.jpg", href: "/gallery?category=bridal" },
  { title: "Grooming for Men", copy: "Precise cuts, beard trims, hair spas and skin care, shaped around how you like to look.", src: "/images/photo-men.jpg", href: "/gallery?category=men" },
];

/** Large type index: pointing at a craft brings its picture into the arch. */
export default function CraftIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
      <ul className="lg:col-span-7 border-b border-brand-mulberry-wine/15">
        {CRAFTS.map((c, i) => {
          const on = i === active;
          return (
            <li key={c.title} className="border-t border-brand-mulberry-wine/15">
              <Link
                href={c.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor="View"
                className="group grid grid-cols-[72px_1fr] lg:grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 py-6 md:py-8 text-brand-mulberry-wine"
              >
                <span className="lg:hidden relative w-[72px] h-[92px] overflow-hidden bg-brand-champagne-blush">
                  <Image src={c.src} alt="" fill sizes="72px" className="object-cover" />
                </span>
                <span className="flex flex-col gap-2">
                  <span className={`font-brand-display text-[28px] sm:text-[38px] lg:text-[52px] leading-[1.08] transition-colors duration-500 ${on ? "" : "lg:text-brand-wine-80"}`}>{c.title}</span>
                  <span className="font-brand-body text-[16px] leading-[1.65] text-brand-on-surface-variant max-w-[460px]">{c.copy}</span>
                </span>
                <span className={`hidden lg:inline-flex items-center gap-3 ${LABEL} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>
                  See the work
                  <ArrowRight className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="depth [--depth:36px] hidden lg:block lg:col-span-4 lg:col-start-9 relative aspect-[3/4] overflow-hidden bg-brand-champagne-blush" aria-hidden="true">
        {CRAFTS.map((c, i) => (
          <Image
            key={c.title}
            src={c.src}
            alt=""
            fill
            sizes="(max-width: 1024px) 0px, 380px"
            className={`object-cover transition-[opacity,scale] duration-[900ms] ease-out ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          />
        ))}
      </div>
    </div>
  );
}
