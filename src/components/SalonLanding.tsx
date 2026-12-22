"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import HomeHero from "@/components/HomeHero";
import ScrollHero from "@/components/ScrollHero";
import TreatmentMenu, { TREATMENTS, WhatsAppIcon, enquiryMessage, formatDuration, whatsappLink } from "@/components/TreatmentMenu";

/* ===========================================================================
 * NextGen Salon — editorial landing page.
 * Built on the Brand Guidelines (Edition 01 · 2026):
 *  · Mulberry Wine + Champagne Blush carry the page; Rose Gold is the jewel
 *    (hairlines, small marks, buttons on wine). Never Rose Gold text on light.
 *  · Belgiano for display/headings (single regular weight, never faux bold or
 *    italic), Josefin Sans for widely tracked labels, Lato for body & buttons.
 *  · The logo only ever sits on flat Wine, at ≥120px wide with clear space.
 * ========================================================================= */

type ServiceOption =
  | "Haircuts & Styling"
  | "Clinical Skin Care"
  | "Nail Art & Extensions"
  | "Bridal & Occasion Makeup";

const PHONE_DISPLAY = "+91 8141 388 388";
const PHONE_HREF = "tel:+918141388388";
const WHATSAPP_HREF = "https://wa.me/918141388388";
const MAPS_HREF = "https://maps.google.com/?q=NextGen+Salon+Bodakdev+Ahmedabad+380054";

/* ---------- Shared class recipes ---------- */
const CONTAINER = "max-w-[1280px] mx-auto px-6 md:px-12";
const EYEBROW = "font-brand-eyebrow text-brand-eyebrow uppercase";
const LABEL = "font-brand-eyebrow text-brand-label-md uppercase";
const DISPLAY = "font-brand-display font-normal leading-[1.1] tracking-[-0.01em]";
const BODY = "font-brand-body font-light text-base leading-[1.75]";

const BTN =
  "group inline-flex items-center justify-center gap-3 rounded-[1px] font-brand-label text-brand-label-lg uppercase transition-colors duration-500 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4";
const BTN_ROSE = `${BTN} bg-brand-rose-gold text-brand-mulberry-wine hover:bg-brand-champagne-blush focus-visible:outline-brand-rose-gold`;
const BTN_WINE = `${BTN} bg-brand-mulberry-wine text-brand-champagne-blush hover:bg-brand-wine-80 focus-visible:outline-brand-mulberry-wine`;
const BTN_GHOST_DARK = `${BTN} border border-brand-mulberry-wine/40 text-brand-mulberry-wine hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush focus-visible:outline-brand-mulberry-wine`;

const FIELD =
  "w-full bg-transparent border-0 border-b border-brand-mulberry-wine/25 rounded-none px-0 py-3 font-brand-body text-base text-brand-mulberry-wine placeholder:text-brand-wine-60 focus:border-brand-mulberry-wine focus:outline-none focus:ring-0 transition-colors";
const FIELD_LABEL = `${LABEL} block text-brand-on-surface-variant`;

/* ---------- Content ---------- */
const NAV = [
  { href: "/services", label: "Services" },
  { href: "#story", label: "Our Story" },
  { href: "#artists", label: "Artists" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

const SERVICE_OPTIONS: ServiceOption[] = [
  "Haircuts & Styling",
  "Clinical Skin Care",
  "Nail Art & Extensions",
  "Bridal & Occasion Makeup",
];

/* Achievements strip — placeholder figures, confirm before launch */
const STATS = [
  { label: "Guest rating", value: "4.5★", note: "Loved across Bodakdev" },
  { label: "For Women & Men", value: "Unisex", note: "Bespoke craft for every guest" },
  { label: "Under One Roof", value: "4 Crafts", note: "Hair · Skin · Makeup · Nails" },
  { label: "Risk-free Promise", value: "24 h", note: "Free reschedule, no questions" },
];

/* The NextGen Difference — one short line each, so the section scans at a glance */
const PILLARS = [
  {
    title: "Tailored to you",
    copy: "Cuts mapped to your face shape and natural growth.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M9.5 14.5l1.5-4 4-1.5-1.5 4z" />
      </>
    ),
  },
  {
    title: "Botanical care",
    copy: "Ammonia-free colour that leaves hair stronger.",
    icon: <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zm0 0 7-7" />,
  },
  {
    title: "For women & men",
    copy: "Editorial artistry and precise grooming, one calm studio.",
    icon: (
      <>
        <circle cx="9" cy="9" r="3.5" />
        <circle cx="16.5" cy="10.5" r="2.8" />
        <path d="M3 20c.6-3.6 3-5.5 6-5.5s5.4 1.9 6 5.5M14.5 15.2c2.8-.4 5.6 1.2 6.5 4.8" />
      </>
    ),
  },
  {
    title: "Never rushed",
    copy: "One artist, one guest, a free consultation every time.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
];

const ARTISTS = [
  {
    name: "Ananya Desai",
    first: "Ananya",
    role: "Creative Director",
    specialty: "Precision cuts & dimensional colour",
    note: "Architectural cuts, balayage and colour correction.",
    image: "/images/artist-ananya.jpg",
    position: "object-top",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Rohan Mehta",
    first: "Rohan",
    role: "Senior Style Director",
    specialty: "Men's grooming & texture",
    note: "Tailored men's cuts, beard sculpting and scalp rituals.",
    image: "/images/artist-rohan.jpg",
    position: "object-center",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Meera Kapoor",
    first: "Meera",
    role: "Bridal & Beauty Artist",
    specialty: "HD makeup & skin prep",
    note: "Bridal trials, skin-true HD makeup and sculptural updos.",
    image: "/images/artist-meera.jpg",
    position: "object-center",
    service: "Bridal & Occasion Makeup" as ServiceOption,
  },
];

/* Placeholder testimonials — replace with real guest reviews (and photos, with consent) */
const REVIEWS = [
  {
    quote:
      "The calmest studio in Bodakdev. My balayage held its shine for weeks, and the consultation never once felt rushed.",
    author: "Rhea Patel",
    tag: "Women · Balayage",
    treatment: "Hand-painted Dimensional Balayage",
    treatmentId: "w-balayage",
    image: "/images/look-hair.jpg",
  },
  {
    quote:
      "My bridal makeup looked like real skin — soft, luminous, and it lasted beautifully from the ceremony to the last dance.",
    author: "Kavya Shah",
    tag: "Women · Bridal",
    treatment: "Bridal Makeup & Hair Suite",
    treatmentId: "w-bridal",
    image: "/images/look-bridal.jpg",
  },
  {
    quote:
      "Sixty unhurried minutes and my skin looked rested for a week. The most calming facial I have had in Ahmedabad.",
    author: "Nisha Mehta",
    tag: "Women · Skin",
    treatment: "Botanical Hydra-Glow Facial",
    treatmentId: "w-facial",
    image: "/images/photo-skin.jpg",
  },
];

/* Lookbook — every look can be enquired about on WhatsApp */
const LOOKBOOK = [
  { src: "/images/look-hair.jpg", tag: "Women · Cut & Styling", title: "Soft Cashmere Waves" },
  { src: "/images/photo-hair.jpg", tag: "Women · Gloss & Tone", title: "High-Gloss Long Layers" },
  { src: "/images/look-bridal.jpg", tag: "Women · Bridal", title: "Pearl Bridal Glow" },
  { src: "/images/proto-nails.jpg", tag: "Women · Nail Art", title: "Blush Gel Finish" },
];

/* ---------- Icons (hairline, to match the brand's fine rules) ---------- */
function Icon({ children, className = "w-4 h-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}
const ArrowRight = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
);
const ArrowLeft = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </Icon>
);
const CloseIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Icon>
);

function Rule({ className = "w-10" }: { className?: string }) {
  return <span className={`block h-px bg-brand-rose-gold ${className}`} aria-hidden="true" />;
}

function Eyebrow({ children, tone = "dark", center = false }: { children: ReactNode; tone?: "dark" | "light"; center?: boolean }) {
  return (
    <div className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
      <Rule className="w-8" />
      <span className={`${EYEBROW} whitespace-nowrap ${tone === "light" ? "text-brand-rose-gold" : "text-brand-on-surface-variant"}`}>
        {children}
      </span>
      {center && <Rule className="w-8" />}
    </div>
  );
}

/* ===========================================================================
 * Page
 * ========================================================================= */
export default function SalonLanding({ page = "home" }: { page?: "home" | "services" }) {
  const isHome = page === "home";
  /* on /services, links to home sections point back to the home page */
  const links = NAV.map((l) => (isHome || !l.href.startsWith("#") ? l : { ...l, href: `/${l.href}` }));
  const [review, setReview] = useState(0);
  const [activeArtist, setActiveArtist] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  /* header is transparent (wine on white) while the white hero stage sits beneath it */
  const [overHero, setOverHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceOption>("Haircuts & Styling");
  const [selectedArtist, setSelectedArtist] = useState("Any available artist");
  const [bookingName, setBookingName] = useState("");

  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState("");

  /* "Add to visit" itinerary built from the treatment menu */
  const [itinerary, setItinerary] = useState<string[]>([]);
  const toggleTreatment = (id: string) =>
    setItinerary((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const visit = itinerary.map((id) => TREATMENTS.find((t) => t.id === id)!).filter(Boolean);
  const visitMinutes = visit.reduce((sum, t) => sum + t.duration, 0);

  useEffect(() => {
    const t = window.setTimeout(() => setReview((r) => (r + 1) % REVIEWS.length), 7000);
    return () => window.clearTimeout(t);
  }, [review]);

  /* Header state, Escape to close overlays */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const hero = document.querySelector("[data-hero]");
      /* transparent only while the hero stage is pinned; solid Wine as soon as it starts to scroll away */
      setOverHero(!!hero && hero.getBoundingClientRect().bottom >= window.innerHeight - 2);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBookingOpen(false);
        setMenuOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  /* Lock page scroll behind overlays */
  useEffect(() => {
    document.body.style.overflow = bookingOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen, menuOpen]);

  const openBooking = (service: ServiceOption = "Haircuts & Styling", artist = "Any available artist") => {
    setSelectedService(service);
    setSelectedArtist(artist);
    setBookingSubmitted(false);
    setMenuOpen(false);
    setBookingOpen(true);
  };

  /* "Book this exact ritual" — adds the treatment to the visit and opens booking */
  const bookRitual = (id: string) => {
    setItinerary((list) => (list.includes(id) ? list : [...list, id]));
    openBooking();
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const light = overHero && !menuOpen;
  /* Wine is the accent, not the surface: the bar is always light with Wine type */
  const navTone = "text-brand-mulberry-wine hover:text-brand-wine-60";

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-on-surface font-brand-body">
      {/* ================= HEADER ================= */}
      {/* Transparent over the white hero; past it a frosted white bar. Wine type and the Wine
          logo throughout — Wine is used as the accent, never as a large surface. */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color] duration-500 border-b ${
          light ? "bg-transparent border-transparent" : "bg-white/90 backdrop-blur-md border-brand-mulberry-wine/10"
        }`}
      >
        <div className={`${CONTAINER} ${scrolled ? "h-[68px]" : "h-[108px]"} transition-[height] duration-500 grid grid-cols-[1fr_auto_1fr] items-center gap-6`}>
          {/* Left: nav (desktop) / menu (mobile) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden -ml-2 p-2 ${navTone} transition-colors cursor-pointer`}
              aria-label="Open menu"
            >
              <Icon className="w-6 h-6">
                <path d="M3 8h18M3 16h12" />
              </Icon>
            </button>
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
              {links.slice(0, 3).map((l) => (
                <a key={l.href} href={l.href} className={`${LABEL} ${navTone} transition-colors duration-300 link-line pb-1`}>
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Centre: full logo (≥120px wide, clear space) at rest; the monogram — approved for
              small spaces — once the header compacts on scroll. Wine artwork over the white hero. */}
          <a href={isHome ? "#top" : "/"} className="relative w-[124px] h-full flex items-center justify-center" aria-label="NextGen Salon — back to top">
            {[
              { src: "/images/logo-wine.png", on: !scrolled },
            ].map((l) => (
              <Image key={l.src} src={l.src} alt={l.on ? "NextGen Salon" : ""} width={1600} height={1014} priority className={`absolute h-[78px] w-auto transition-all duration-500 ${l.on ? "opacity-100" : "opacity-0 scale-90"}`} />
            ))}
            {[
              { src: "/images/monogram-wine.png", on: scrolled },
            ].map((l) => (
              <Image key={l.src} src={l.src} alt="" width={504} height={518} className={`absolute h-11 w-auto transition-all duration-500 ${l.on ? "opacity-100" : "opacity-0 scale-75"}`} />
            ))}
          </a>

          {/* Right: nav + booking */}
          <div className="flex items-center justify-end gap-9">
            <nav aria-label="Secondary" className="hidden xl:flex items-center gap-9">
              {links.slice(3).map((l) => (
                <a key={l.href} href={l.href} className={`${LABEL} ${navTone} transition-colors duration-300 link-line pb-1`}>
                  {l.label}
                </a>
              ))}
            </nav>
            <button type="button" onClick={() => openBooking()} className={`${BTN_WINE} px-4 sm:px-7 ${scrolled ? "py-3" : "py-3.5"}`}>
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a Visit</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-brand-ivory text-brand-mulberry-wine flex flex-col drawer-backdrop" role="dialog" aria-modal="true" aria-label="Menu">
          <div className={`${CONTAINER} w-full h-[108px] flex items-center justify-between`}>
            <Image src="/images/logo-wine.png" alt="NextGen Salon" width={1600} height={1014} className="h-[78px] w-auto" />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-2 -mr-2 hover:text-brand-wine-60 cursor-pointer">
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
          <nav className={`${CONTAINER} w-full flex-1 flex flex-col justify-center gap-2`} aria-label="Mobile">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="hero-rise flex items-baseline gap-5 py-3 border-b border-brand-mulberry-wine/10"
                style={{ animationDelay: `${120 + i * 70}ms` }}
              >
                <span className={`${LABEL} text-brand-wine-60`}>{pad(i + 1)}</span>
                <span className="font-brand-display text-[34px] leading-tight">{l.label}</span>
              </a>
            ))}
          </nav>
          <div className={`${CONTAINER} w-full pb-10 flex flex-col gap-5`}>
            <button type="button" onClick={() => openBooking()} className={`${BTN_WINE} w-full py-4`}>
              Book a Visit
            </button>
            <a href={PHONE_HREF} className="text-center font-brand-body font-light text-brand-on-surface-variant tabular-nums">
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}

      <main id="top" className="flex-1">
        {/* ================= HERO ================= */}
        {/* Home: the four-guest line-up. Services: the one-craft-at-a-time scroll story. */}
        {isHome ? <HomeHero onBook={() => openBooking()} /> : <ScrollHero onBook={() => openBooking()} />}

        {/* ================= ACHIEVEMENTS + THE NEXTGEN DIFFERENCE ================= */}
        {isHome && (
        <section id="difference" className="scroll-mt-[68px] bg-brand-ivory py-16 md:py-24">
          <div className={CONTAINER}>
            {/* Headline + one sentence */}
            <div className="reveal max-w-[720px] mx-auto text-center flex flex-col items-center gap-5">
              <Eyebrow center>The NextGen Difference</Eyebrow>
              <h2 className={`${DISPLAY} text-[32px] sm:text-[44px] text-brand-mulberry-wine`}>Refined, warm and quietly confident.</h2>
              <p className="font-brand-body font-light text-[16px] sm:text-[17px] leading-[1.7] text-brand-on-surface-variant max-w-[560px]">
                We design every visit for results that last, not for speed.
              </p>
            </div>

            {/* Four pillars: icon, title, one line */}
            <ul className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {PILLARS.map((pl) => (
                <li
                  key={pl.title}
                  className="reveal group bg-white border border-brand-mulberry-wine/[0.08] rounded-[2px] p-6 md:p-7 flex sm:flex-col items-start gap-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(95,44,46,0.35)]"
                >
                  <span className="shrink-0 w-12 h-12 rounded-full bg-brand-champagne-blush text-brand-mulberry-wine flex items-center justify-center">
                    <Icon className="w-[22px] h-[22px]">{pl.icon}</Icon>
                  </span>
                  <span className="flex flex-col gap-2">
                    <h3 className="font-brand-headline text-[21px] leading-tight text-brand-mulberry-wine">{pl.title}</h3>
                    <p className="font-brand-body text-[15px] leading-[1.6] text-brand-on-surface-variant">{pl.copy}</p>
                  </span>
                </li>
              ))}
            </ul>

            {/* Achievements: big numbers, short labels */}
            <dl className="reveal mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border-t border-brand-mulberry-wine/10">
              {STATS.map((st, i) => (
                <div
                  key={st.label}
                  className={`flex flex-col items-center text-center gap-2 pt-8 pb-2 px-3 ${i % 2 ? "border-l" : ""} ${i > 0 ? "lg:border-l" : ""} ${i > 1 ? "max-lg:pt-6 max-lg:mt-2 max-lg:border-t" : ""} border-brand-mulberry-wine/10`}
                >
                  <dt className={`order-2 ${LABEL} text-[10px] text-brand-on-surface-variant`}>{st.label}</dt>
                  <dd className="order-1 font-brand-display text-[38px] sm:text-[46px] leading-none text-brand-mulberry-wine">{st.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        )}

        {/* ================= SERVICES / TREATMENT MENU ================= */}
        <TreatmentMenu itinerary={itinerary} onToggle={toggleTreatment} />

        {isHome && (
          <>
        {/* ================= STORY ================= */}
        <section id="story" className="scroll-mt-[68px] bg-brand-surface py-16 md:py-24">
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center`}>
            <div className="lg:col-span-6 relative pb-12 sm:pb-16">
              <div className="reveal relative w-[84%] aspect-[4/3] overflow-hidden">
                <Image src="/images/photo-hair.jpg" alt="Model with long, glossy waves styled at NextGen Salon" fill sizes="(max-width: 1024px) 82vw, 42vw" className="object-cover object-[35%_center]" />
              </div>
              <div className="reveal absolute right-0 bottom-0 w-[40%] aspect-square overflow-hidden border-[10px] border-brand-surface">
                <Image src="/images/proto-studio.jpg" alt="The NextGen studio floor" fill sizes="(max-width: 1024px) 46vw, 24vw" className="object-cover" />
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-5">
              <div className="reveal flex flex-col gap-6">
                <Eyebrow>Our Story</Eyebrow>
                <h2 className={`${DISPLAY} text-[34px] sm:text-[42px] text-brand-mulberry-wine`}>
                  Beauty is personal. So is every visit.
                </h2>
              </div>
              <p className={`reveal ${BODY} text-brand-on-surface-variant`}>
                NextGen Salon pairs the calm of a luxury studio with a modern, forward-looking spirit.
                Hair, skin, makeup and nails live together under one roof in Bodakdev — so your whole
                ritual flows, unhurried, from one expert hand to the next.
              </p>
              <p className={`reveal ${BODY} text-brand-on-surface-variant`}>
                We take time to listen before we begin. The result is never a trend imposed on you; it
                is simply you, at your most polished.
              </p>
              <div className="reveal flex items-center gap-5 pt-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                  <Image src="/images/artist-ananya.jpg" alt="" fill sizes="56px" className="object-cover object-top" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-brand-headline text-[22px] leading-none text-brand-mulberry-wine">Ananya Desai</span>
                  <span className={`${LABEL} text-brand-on-surface-variant`}>Founder &amp; Creative Director</span>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* ================= ARTISTS ================= */}
        <section id="artists" className="scroll-mt-[68px] bg-brand-ivory text-brand-mulberry-wine py-16 md:py-20">
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center`}>
            <div className="reveal lg:col-span-5">
              <div className="relative aspect-[5/4] lg:aspect-[4/5] lg:max-h-[520px] w-full overflow-hidden bg-brand-champagne-blush">
                {ARTISTS.map((a, i) => (
                  <Image
                    key={a.name}
                    src={a.image}
                    alt={i === activeArtist ? a.name : ""}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover ${a.position} transition-all duration-[1000ms] ease-out ${i === activeArtist ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-4 border border-white/50" />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="reveal flex flex-col gap-5">
                <Eyebrow>The Atelier</Eyebrow>
                <h2 className={`${DISPLAY} text-[32px] sm:text-[40px] text-brand-mulberry-wine`}>
                  Artists who listen before they lift a shear.
                </h2>
                <p className={`${BODY} text-[15px] text-brand-on-surface-variant max-w-[520px]`}>
                  Every visit begins with feeling understood. Choose an artist below to book with them
                  directly, or let our concierge match you.
                </p>
              </div>

              <ul className="reveal flex flex-col gap-3">
                {ARTISTS.map((a, i) => {
                  const on = i === activeArtist;
                  return (
                    <li key={a.name}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveArtist(i)}
                        onFocus={() => setActiveArtist(i)}
                        onClick={() => openBooking(a.service, a.name)}
                        className={`group w-full text-left px-5 py-4 border grid grid-cols-[1fr_auto] items-center gap-4 transition-colors duration-500 cursor-pointer ${
                          on ? "border-brand-mulberry-wine/40 bg-white shadow-[0_12px_30px_-18px_rgba(95,44,46,0.35)]" : "border-brand-mulberry-wine/12 hover:border-brand-mulberry-wine/40"
                        }`}
                      >
                        <span className="flex flex-col gap-1.5 min-w-0">
                          <span className={`${LABEL} text-[10px] text-brand-wine-60`}>
                            {a.role} · {a.specialty}
                          </span>
                          <span className="font-brand-headline text-[22px] leading-tight text-brand-mulberry-wine">{a.name}</span>
                          <span className="font-brand-body font-light text-[13px] text-brand-on-surface-variant">{a.note}</span>
                        </span>
                        <span className={`inline-flex items-center gap-2 ${LABEL} text-[10px] transition-colors ${on ? "text-brand-wine-60" : "text-brand-on-surface-variant"}`}>
                          Book <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section id="reviews" className="scroll-mt-[68px] bg-brand-surface py-12 md:py-14">
          <div className={CONTAINER}>
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-4">
                <Eyebrow>Guest Transformations</Eyebrow>
                <h2 className={`${DISPLAY} text-[32px] sm:text-[40px] text-brand-mulberry-wine`}>Real voices from our chairs.</h2>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {[
                  { label: "Previous review", dir: -1, icon: <ArrowLeft /> },
                  { label: "Next review", dir: 1, icon: <ArrowRight /> },
                ].map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    aria-label={b.label}
                    onClick={() => setReview((r) => (r + b.dir + REVIEWS.length) % REVIEWS.length)}
                    className="w-11 h-11 rounded-full border border-brand-rose-gold text-brand-mulberry-wine flex items-center justify-center hover:bg-brand-mulberry-wine hover:border-brand-mulberry-wine hover:text-brand-champagne-blush transition-colors duration-500 cursor-pointer"
                  >
                    {b.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature card */}
            <div className="reveal mt-6 bg-brand-champagne-blush border border-brand-rose-gold/60 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center px-6 py-10 md:px-12 md:py-8">
              <div className="md:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[230px]">
                  <div className="relative aspect-[4/5] rounded-t-full overflow-hidden border border-brand-rose-gold">
                    {REVIEWS.map((r, i) => (
                      <Image
                        key={r.author}
                        src={r.image}
                        alt={i === review ? r.author : ""}
                        fill
                        sizes="230px"
                        className={`object-cover transition-opacity duration-1000 ${i === review ? "opacity-100" : "opacity-0"}`}
                      />
                    ))}
                  </div>
                  <span className={`absolute left-1/2 -translate-x-1/2 -bottom-4 whitespace-nowrap px-5 py-2.5 bg-brand-mulberry-wine border border-brand-rose-gold/50 ${LABEL} text-[10px] text-brand-champagne-blush`}>
                    {REVIEWS[review].tag}
                  </span>
                </div>
              </div>

              <figure key={review} className="md:col-span-7 fade-swap flex flex-col gap-4">
                <span className="text-brand-mulberry-wine text-sm tracking-[0.3em]" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote className={`${DISPLAY} text-[22px] sm:text-[26px] leading-[1.4] text-brand-mulberry-wine`}>
                  &ldquo;{REVIEWS[review].quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-brand-rose-gold flex flex-col gap-1">
                  <span className="font-brand-headline text-[20px] text-brand-mulberry-wine">{REVIEWS[review].author}</span>
                  <span className="font-brand-body text-[13px] text-brand-on-surface-variant">{REVIEWS[review].treatment}</span>
                </figcaption>
                <button type="button" onClick={() => bookRitual(REVIEWS[review].treatmentId)} className={`${BTN_WINE} self-start mt-1 px-6 py-3.5`}>
                  Book this exact ritual
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </figure>
            </div>

            {/* Selector */}
            <div className="reveal mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4" role="tablist" aria-label="Reviews">
              {REVIEWS.map((r, i) => {
                const on = i === review;
                return (
                  <button
                    key={r.author}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setReview(i)}
                    className={`relative overflow-hidden text-left flex items-center gap-4 px-4 py-3.5 border transition-colors duration-500 cursor-pointer ${
                      on ? "bg-brand-champagne-blush border-brand-mulberry-wine" : "bg-brand-surface border-brand-rose-gold/60 hover:border-brand-rose-gold"
                    }`}
                  >
                    <span className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-brand-rose-gold/60">
                      <Image src={r.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="flex flex-col gap-1 min-w-0">
                      <span className={`${LABEL} text-[10px] text-brand-on-surface-variant truncate`}>{r.tag}</span>
                      <span className="font-brand-headline text-[17px] leading-none text-brand-mulberry-wine">{r.author}</span>
                    </span>
                    {on && <span key={review} className="hero-progress absolute left-0 bottom-0 h-[2px] w-full bg-brand-mulberry-wine" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= LOOKBOOK ================= */}
        <section id="gallery" className="scroll-mt-[68px] bg-brand-champagne-blush py-16 md:py-20">
          <div className={CONTAINER}>
            <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="flex flex-col gap-4">
                <Eyebrow>Unisex Lookbook</Eyebrow>
                <h2 className={`${DISPLAY} text-[32px] sm:text-[40px] text-brand-mulberry-wine`}>Signature transformations.</h2>
                <p className={`${BODY} text-[15px] text-brand-on-surface-variant max-w-[520px]`}>
                  Love a look? Enquire on WhatsApp and our artists will tailor it to your hair, skin and occasion.
                </p>
              </div>
              <button type="button" onClick={() => openBooking()} className={`${BTN_WINE} self-start md:self-auto px-7 py-3.5`}>
                Book your look
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {LOOKBOOK.map((l) => (
                <article key={l.title} className="reveal group bg-brand-surface border border-brand-rose-gold/60 p-2.5 md:p-3 flex flex-col">
                  <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden">
                    <Image src={l.src} alt={l.title} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" />
                  </div>
                  <div className="px-1.5 pt-4 pb-1.5 flex flex-col gap-2 flex-1">
                    <span className={`${LABEL} text-[10px] text-brand-on-surface-variant`}>{l.tag}</span>
                    <div className="flex items-end justify-between gap-3 mt-auto">
                      <h3 className="font-brand-headline text-[18px] md:text-[20px] leading-tight text-brand-mulberry-wine">{l.title}</h3>
                      <a
                        href={whatsappLink(`Hello NextGen Salon, I love the "${l.title}" look from your lookbook. Could you tell me more?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${l.title} on WhatsApp`}
                        className="shrink-0 inline-flex items-center gap-1.5 font-brand-label text-[10px] font-bold tracking-[0.18em] uppercase text-brand-mulberry-wine hover:text-brand-wine-80"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span className="link-line pb-0.5 hidden sm:inline">Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

          </>
        )}

        {/* ================= VISIT ================= */}
        <section id="visit" className="scroll-mt-[68px] bg-brand-ivory text-brand-mulberry-wine">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[320px] lg:min-h-[560px] overflow-hidden">
              <Image src="/images/proto-studio.jpg" alt="NextGen Salon studio interior, Bodakdev" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="px-6 md:px-12 lg:px-16 xl:px-20 py-14 lg:py-16 flex flex-col justify-center gap-7">
              <div className="reveal flex flex-col gap-6">
                <Eyebrow>Visit the Studio</Eyebrow>
                <h2 className={`${DISPLAY} text-[34px] sm:text-[42px] text-brand-mulberry-wine`}>
                  Calm &amp; welcoming,
                  <br />
                  in Bodakdev.
                </h2>
              </div>

              <dl className="reveal border-b border-brand-mulberry-wine/12">
                {[
                  { k: "Address", v: "No. 54, Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad 380054" },
                  { k: "Hours", v: "Open daily · 10:00 AM – 8:30 PM" },
                  { k: "Telephone", v: PHONE_DISPLAY, href: PHONE_HREF },
                ].map((row) => (
                  <div key={row.k} className="grid grid-cols-[110px_1fr] gap-6 py-4 border-t border-brand-mulberry-wine/12">
                    <dt className={`${LABEL} text-brand-wine-60 pt-1`}>{row.k}</dt>
                    <dd className="font-brand-body font-light text-[15px] leading-[1.7] text-brand-mulberry-wine tabular-nums">
                      {row.href ? (
                        <a href={row.href} className="link-line pb-0.5 hover:text-brand-wine-80 transition-colors">
                          {row.v}
                        </a>
                      ) : (
                        row.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="reveal flex flex-wrap gap-4">
                <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className={`${BTN_WINE} px-8 py-4`}>
                  Get Directions
                </a>
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`${BTN_GHOST_DARK} px-8 py-4`}>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="scroll-mt-[68px] bg-brand-champagne-blush py-16 md:py-24">
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-16`}>
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="reveal flex flex-col gap-6">
                <Eyebrow>Concierge</Eyebrow>
                <h2 className={`${DISPLAY} text-[34px] sm:text-[42px] text-brand-mulberry-wine`}>Begin your visit.</h2>
              </div>
              <p className={`reveal ${BODY} text-brand-on-surface-variant max-w-[400px]`}>
                Questions about bridal packages, treatments or availability? Leave a note and our
                concierge will be in touch within the day.
              </p>
              <div className="reveal flex flex-col gap-2 pt-2">
                <span className={`${LABEL} text-brand-on-surface-variant`}>Or call us</span>
                <a href={PHONE_HREF} className="font-brand-headline text-[30px] text-brand-mulberry-wine tabular-nums hover:text-brand-wine-80 transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              {!inquirySent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                  className="reveal grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7"
                >
                  <div>
                    <label htmlFor="inq-name" className={FIELD_LABEL}>Name</label>
                    <input id="inq-name" required value={inquiryName} onChange={(e) => setInquiryName(e.target.value)} placeholder="Your full name" className={FIELD} />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className={FIELD_LABEL}>Phone</label>
                    <input id="inq-phone" type="tel" required placeholder="+91" className={FIELD} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-service" className={FIELD_LABEL}>Interested in</label>
                    <select id="inq-service" className={`${FIELD} field-select cursor-pointer`} defaultValue="">
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-msg" className={FIELD_LABEL}>Message</label>
                    <textarea id="inq-msg" rows={3} placeholder="Tell us a little about what you have in mind" className={`${FIELD} resize-none`} />
                  </div>
                  <div className="sm:col-span-2 pt-2">
                    <button type="submit" className={`${BTN_WINE} px-10 py-[18px]`}>
                      Send Enquiry
                      <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="fade-swap flex flex-col items-start gap-6 py-10">
                  <Image src="/images/monogram-wine.png" alt="" width={504} height={518} className="w-12 h-auto" />
                  <p className={`${DISPLAY} text-[32px] text-brand-mulberry-wine`}>Thank you, {inquiryName}.</p>
                  <p className={`${BODY} text-brand-on-surface-variant`}>Our Bodakdev concierge will be in touch shortly.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-brand-mulberry-wine text-brand-champagne-blush pt-16 md:pt-20 pb-8">
        <div className={`${CONTAINER} flex flex-col items-center text-center`}>
          <Image src="/images/logo-rosegold.png" alt="NextGen Salon" width={1600} height={1014} className="h-[90px] w-auto" />
          <p className="mt-6 font-brand-display text-[24px] sm:text-[26px] text-brand-champagne-blush">Beauty, thoughtfully crafted.</p>

          <nav aria-label="Footer" className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={`${LABEL} text-brand-champagne-blush hover:text-brand-rose-gold transition-colors link-line pb-1`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-brand-rose-gold/25">
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-brand-rose-gold`}>Studio</span>
              <span className="font-brand-body font-light text-sm leading-[1.7] text-brand-champagne-blush/90">
                No. 54, Spring Field, Judges Bunglow Rd,
                <br />
                Bodakdev, Ahmedabad 380054
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-brand-rose-gold`}>Hours</span>
              <span className="font-brand-body font-light text-sm leading-[1.7] text-brand-champagne-blush/90">
                Open daily
                <br />
                10:00 AM – 8:30 PM
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-brand-rose-gold`}>Contact</span>
              <span className="font-brand-body font-light text-sm leading-[1.7] text-brand-champagne-blush/90">
                <a href={PHONE_HREF} className="link-line pb-0.5 hover:text-brand-rose-gold tabular-nums">{PHONE_DISPLAY}</a>
                <br />
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 hover:text-brand-rose-gold">WhatsApp</a>
              </span>
            </div>
          </div>

          <div className="mt-8 w-full flex flex-col sm:flex-row items-center justify-between gap-3 font-brand-body text-xs text-brand-champagne-blush/70">
            <span>© 2026 NextGen Salon. All rights reserved.</span>
            <span className={`${LABEL} text-[10px] text-brand-champagne-blush/70`}>Bodakdev · Ahmedabad</span>
          </div>
        </div>
      </footer>

      {/* ================= VISIT BAR (appears once treatments are added) ================= */}
      {visit.length > 0 && !bookingOpen && (
        <>
          <div className="h-24" aria-hidden="true" />
          <div className="fade-swap fixed bottom-0 inset-x-0 z-30 bg-brand-mulberry-wine text-brand-champagne-blush border-t border-brand-rose-gold/40" role="region" aria-label="Your visit">
            <div className={`${CONTAINER} py-4 flex items-center justify-between gap-6`}>
              <div className="flex items-center gap-5 min-w-0">
                <Image src="/images/monogram-rosegold.png" alt="" width={504} height={518} className="hidden sm:block w-10 h-auto" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className={`${LABEL} text-brand-rose-gold`}>Your visit</span>
                  <span className="font-brand-body font-light text-sm text-brand-champagne-blush truncate">
                    {visit.length} {visit.length === 1 ? "treatment" : "treatments"} · {formatDuration(visitMinutes)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-5 sm:gap-8 shrink-0">
                <a
                  href={whatsappLink(enquiryMessage(visit.map((t) => t.name)))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hidden md:inline-flex items-center gap-2 ${LABEL} text-brand-champagne-blush hover:text-brand-rose-gold transition-colors`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span className="link-line pb-1">Enquire on WhatsApp</span>
                </a>
                <button type="button" onClick={() => setItinerary([])} className={`hidden sm:inline ${LABEL} text-brand-champagne-blush/80 hover:text-brand-rose-gold link-line pb-1 cursor-pointer`}>
                  Clear
                </button>
                <button type="button" onClick={() => openBooking()} className={`${BTN_ROSE} px-5 sm:px-7 py-3.5`}>
                  <span className="sm:hidden">Book</span>
                  <span className="hidden sm:inline">Book this visit</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ================= FLOATING WHATSAPP ================= */}
      {visit.length === 0 && !bookingOpen && !menuOpen && (
        <a
          href={whatsappLink("Hello NextGen Salon, I'd like to know more about your treatments.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with NextGen Salon on WhatsApp"
          className="group fixed bottom-5 right-5 md:bottom-8 md:right-8 z-30 flex items-center gap-3 h-14 pl-4 pr-4 md:pr-5 rounded-full bg-brand-mulberry-wine text-brand-champagne-blush border border-brand-rose-gold/60 shadow-[0_10px_30px_rgba(95,44,46,0.25)] hover:bg-brand-wine-80 transition-colors"
        >
          <WhatsAppIcon className="w-6 h-6 text-brand-rose-gold" />
          <span className={`hidden md:inline ${LABEL} text-[10px]`}>Enquire</span>
        </a>
      )}

      {/* ================= BOOKING DRAWER ================= */}
      {bookingOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button type="button" aria-label="Close booking" onClick={() => setBookingOpen(false)} className="drawer-backdrop absolute inset-0 bg-brand-mulberry-wine/60 cursor-default" />
          <div className="drawer-panel relative w-full max-w-[500px] h-full bg-brand-surface text-brand-mulberry-wine overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-8 md:px-12 pt-8">
              <Image src="/images/monogram-wine.png" alt="" width={504} height={518} className="w-10 h-auto" />
              <button type="button" onClick={() => setBookingOpen(false)} aria-label="Close" className="p-2 -mr-2 text-brand-mulberry-wine hover:text-brand-wine-60 transition-colors cursor-pointer">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="px-8 md:px-12 pt-12 pb-12 flex-1 flex flex-col">
              {!bookingSubmitted ? (
                <>
                  <Eyebrow>Reservations</Eyebrow>
                  <h3 id="booking-title" className={`${DISPLAY} mt-6 text-[36px] text-brand-mulberry-wine`}>
                    Book your appointment.
                  </h3>
                  <p className={`${BODY} mt-4 text-[15px] text-brand-on-surface-variant`}>
                    Share a few details and our concierge will confirm your time personally.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setBookingSubmitted(true);
                    }}
                    className="mt-12 flex flex-col gap-9"
                  >
                    {visit.length > 0 ? (
                      <div>
                        <span className={FIELD_LABEL}>Your visit</span>
                        <ul className="mt-3 border-t border-brand-rose-gold/60">
                          {visit.map((t) => (
                            <li key={t.id} className="py-4 border-b border-brand-rose-gold/60 flex items-start justify-between gap-4">
                              <div className="flex flex-col gap-1">
                                <span className="font-brand-headline text-lg leading-snug text-brand-mulberry-wine">{t.name}</span>
                                <span className="font-brand-body text-xs text-brand-on-surface-variant">
                                  {t.gender} · {formatDuration(t.duration)}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <button type="button" onClick={() => toggleTreatment(t.id)} aria-label={`Remove ${t.name}`} className="p-1 text-brand-wine-60 hover:text-brand-mulberry-wine cursor-pointer">
                                  <CloseIcon className="w-4 h-4" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-4 flex items-baseline justify-between">
                          <span className="font-brand-body text-sm text-brand-on-surface-variant">Estimated time</span>
                          <span className="font-brand-headline text-2xl text-brand-mulberry-wine">{formatDuration(visitMinutes)}</span>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="bk-service" className={FIELD_LABEL}>Service</label>
                        <select id="bk-service" value={selectedService} onChange={(e) => setSelectedService(e.target.value as ServiceOption)} className={`${FIELD} field-select cursor-pointer`}>
                          {SERVICE_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label htmlFor="bk-artist" className={FIELD_LABEL}>Artist</label>
                      <select id="bk-artist" value={selectedArtist} onChange={(e) => setSelectedArtist(e.target.value)} className={`${FIELD} field-select cursor-pointer`}>
                        <option>Any available artist</option>
                        {ARTISTS.map((a) => (
                          <option key={a.name}>{a.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="bk-date" className={FIELD_LABEL}>Date</label>
                        <input id="bk-date" type="date" required className={FIELD} />
                      </div>
                      <div>
                        <label htmlFor="bk-phone" className={FIELD_LABEL}>Phone</label>
                        <input id="bk-phone" type="tel" required placeholder="+91" className={FIELD} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bk-name" className={FIELD_LABEL}>Name</label>
                      <input id="bk-name" required value={bookingName} onChange={(e) => setBookingName(e.target.value)} placeholder="Your full name" className={FIELD} />
                    </div>
                    <button type="submit" className={`${BTN_WINE} mt-4 w-full py-5`}>
                      Request Appointment
                    </button>
                  </form>
                </>
              ) : (
                <div className="fade-swap flex flex-col gap-6 pt-6">
                  <Eyebrow>Request received</Eyebrow>
                  <h3 id="booking-title" className={`${DISPLAY} text-[36px] text-brand-mulberry-wine`}>
                    Thank you, {bookingName}.
                  </h3>
                  <p className={`${BODY} text-brand-on-surface-variant`}>
                    Your {visit.length > 0 ? `${visit.length}-treatment visit` : selectedService.toLowerCase()} request with {selectedArtist.toLowerCase() === "any available artist" ? "our team" : selectedArtist} is with our concierge, who will call to confirm shortly.
                  </p>
                  <button type="button" onClick={() => setBookingOpen(false)} className={`${BTN_WINE} self-start mt-4 px-10 py-4`}>
                    Close
                  </button>
                </div>
              )}

              <div className="mt-auto pt-14 flex flex-col gap-2">
                <span className={`${LABEL} text-brand-on-surface-variant`}>Prefer to talk?</span>
                <a href={PHONE_HREF} className="font-brand-body text-base text-brand-mulberry-wine tabular-nums link-line self-start pb-0.5">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
