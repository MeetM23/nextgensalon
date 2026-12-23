"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HAIRLINE, Menu, X } from "@/components/icons";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "./data";
import { BTN_WINE, CONTAINER, LABEL } from "./ui";

/* One bar for every page: transparent and tall at the top, compact and frosted
   once scrolled. On Home and Services (`hero`) it also stays clear for as long
   as the pinned hero stage is on screen, and "Book" opens their booking drawer
   (`onBook`) instead of going to /book. */
const MOBILE_NAV = [{ href: "/", label: "Home" }, ...NAV];
const pad = (n: number) => String(n).padStart(2, "0");

export default function SiteHeader({ onBook, hero = false }: { onBook?: () => void; hero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(hero);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!hero) return;
      const stage = document.querySelector("[data-hero]");
      /* clear only while the hero stage is pinned; solid as soon as it starts to scroll away */
      const rect = stage?.getBoundingClientRect();
      /* a hero that starts below a cover (Services, on phones) only counts once it is pinned */
      setOverHero(!!rect && rect.bottom >= window.innerHeight - 2 && (rect.top <= 2 || window.scrollY <= 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hero]);

  /* The header outlives navigations, so close the menu whenever the route changes */
  useEffect(() => {
    const dialog = menu.current;
    return () => dialog?.close();
  }, [pathname]);

  const closeMenu = () => menu.current?.close();
  const solid = hero ? !overHero : scrolled;
  const navLink = (l: { href: string; label: string }) => {
    const active = pathname === l.href;
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={active ? "page" : undefined}
        className={`${LABEL} text-brand-mulberry-wine link-line pb-1 whitespace-nowrap ${active ? "link-line-on" : ""}`}
      >
        {l.label}
      </Link>
    );
  };
  const bookClass = `${BTN_WINE} max-lg:min-h-11 px-4 sm:px-7 ${scrolled ? "py-3" : "py-3.5"}`;
  const bookLabel = (
    <>
      <span className="sm:hidden">Book</span>
      <span className="hidden sm:inline">Book a Visit</span>
    </>
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color] duration-500 border-b ${
          solid ? "bg-brand-surface/85 backdrop-blur-md border-brand-mulberry-wine/12" : "bg-transparent border-transparent"
        }`}
      >
        <div className={`${CONTAINER} ${scrolled ? "h-[68px]" : "h-[84px] lg:h-[108px]"} transition-[height] duration-500 grid grid-cols-[1fr_auto_1fr] items-center gap-6`}>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              className="lg:hidden -ml-2 p-2.5 text-brand-mulberry-wine cursor-pointer"
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu className="w-6 h-6" strokeWidth={HAIRLINE} aria-hidden="true" />
            </button>
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 xl:gap-10">{NAV.slice(0, 3).map(navLink)}</nav>
          </div>

          {/* Full logo at rest; the monogram once the bar compacts */}
          <Link href="/" className="relative w-[124px] h-full flex items-center justify-center" aria-label="NextGen Salon, home">
            <Image src="/images/logo-wine.png" alt="" width={1600} height={1014} sizes="124px" loading="eager" className={`absolute h-[60px] lg:h-[78px] w-auto transition-all duration-500 ${scrolled ? "opacity-0 scale-90" : "opacity-100"}`} />
            <Image src="/images/monogram-wine.png" alt="" width={504} height={518} sizes="44px" className={`absolute h-11 w-auto transition-all duration-500 ${scrolled ? "opacity-100" : "opacity-0 scale-75"}`} />
          </Link>

          <div className="flex items-center justify-end gap-8 xl:gap-10">
            <nav aria-label="Secondary" className="hidden lg:flex items-center gap-8 xl:gap-10">{NAV.slice(3).map(navLink)}</nav>
            {onBook ? (
              <button type="button" onClick={onBook} className={bookClass}>{bookLabel}</button>
            ) : (
              <Link href="/book" aria-current={pathname === "/book" ? "page" : undefined} className={bookClass}>{bookLabel}</Link>
            )}
          </div>
        </div>
      </header>

      {/* Native modal dialog: focus stays inside and Escape closes it. The links
          rise in one after another each time it opens, and the panel fades away on close. */}
      <dialog ref={menu} aria-label="Menu" className="site-dialog menu-dialog bg-brand-mulberry-wine text-brand-champagne-blush">
        <div className="min-h-full flex flex-col">
          <div className={`${CONTAINER} w-full h-[84px] shrink-0 flex items-center justify-between`}>
            <Image src="/images/logo-rosegold.png" alt="NextGen Salon" width={1600} height={1014} sizes="124px" className="h-[60px] w-auto" />
            <button type="button" onClick={closeMenu} aria-label="Close menu" className="p-2.5 -mr-2 cursor-pointer">
              <X className="w-6 h-6" strokeWidth={HAIRLINE} aria-hidden="true" />
            </button>
          </div>
          <nav className={`${CONTAINER} w-full flex-1 flex flex-col justify-center py-4`} aria-label="Mobile">
            {MOBILE_NAV.map((l, i) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className="hero-rise flex items-baseline gap-5 py-3.5 border-b border-brand-champagne-blush/20"
                  style={{ animationDelay: `${120 + i * 70}ms` }}
                >
                  <span className={`${LABEL} text-brand-eucalyptus tabular-nums`} aria-hidden="true">{pad(i + 1)}</span>
                  <span className="font-brand-display text-[clamp(26px,8vw,34px)] leading-tight">{l.label}</span>
                  {active && <span className="ml-auto self-center block h-px w-8 bg-brand-eucalyptus" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
          <div className={`${CONTAINER} w-full pb-10 pt-4 flex flex-col gap-5 hero-rise`} style={{ animationDelay: "560ms" }}>
            {onBook ? (
              <button type="button" onClick={() => { closeMenu(); onBook(); }} className="btn-sweep [--sweep:var(--color-brand-eucalyptus)] w-full py-4 bg-brand-champagne-blush text-brand-mulberry-wine font-brand-label text-brand-label-lg uppercase cursor-pointer">Book a Visit</button>
            ) : (
              <Link href="/book" onClick={closeMenu} className="btn-sweep [--sweep:var(--color-brand-eucalyptus)] w-full py-4 text-center bg-brand-champagne-blush text-brand-mulberry-wine font-brand-label text-brand-label-lg uppercase">Book a Visit</Link>
            )}
            <a href={PHONE_HREF} className="self-center py-2 px-4 font-brand-body text-brand-champagne-blush/80 tabular-nums">{PHONE_DISPLAY}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
