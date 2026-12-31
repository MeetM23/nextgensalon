"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type Ref } from "react";
import { ArrowLeft as PArrowLeft, ArrowRight as PArrowRight, HAIRLINE, X, useIconPress, type IconHandle } from "@/components/icons";
import HomeHero from "@/components/HomeHero";
import ScrollHero from "@/components/ScrollHero";
import TreatmentMenu, { WhatsAppIcon, enquiryMessage, enquiryName, whatsappLink } from "@/components/TreatmentMenu";
import { openWhatsApp } from "@/components/site/enquiry";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";
import MenuGuide from "@/components/site/MenuGuide";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/components/site/data";
import { TREATMENTS } from "@/components/site/treatments";
import { BODY, BTN_GHOST, BTN_BLUSH, BTN_WINE, CONTAINER, DISPLAY, Eyebrow, FIELD, FIELD_LABEL, H2, H3, HAIR, Heading, LABEL, LEAD, SECTION, TEXT_LINK } from "@/components/site/ui";

/* ===========================================================================
 * NextGen Salon — Home and Services.
 * Ivory paper, Wine ink: most sections sit on Ivory, one or two on Blush, and
 * Home holds exactly one dark Wine scene (the guest voices) before the footer.
 * Eucalyptus is only ever a small detail.
 * Motion: the two pinned heroes carry the page; below them, pictures pan and
 * open with the scroll and headings arrive a word at a time (globals.css).
 * ========================================================================= */

const MAPS_HREF = "https://maps.google.com/?q=NextGen+Salon+Bodakdev+Ahmedabad+380054";

const SERVICE_OPTIONS = [
  "Haircuts & Styling",
  "Hair Colour",
  "Hair Spa & Smoothing",
  "Facials & Skin Care",
  "Threading & Waxing",
  "Hands, Feet & Nails",
  "Body Rituals",
  "Bridal & Occasion Makeup",
  "Men's Grooming",
] as const;
type ServiceOption = (typeof SERVICE_OPTIONS)[number];

/* Achievements strip — placeholder figures, confirm before launch */
const STATS = [
  { label: "Guest rating", value: "4.5★" },
  { label: "For Women & Men", value: "Unisex" },
  { label: "Under One Roof", value: "4 Crafts" },
];

/* The NextGen Difference — one short line each, so the section scans at a glance */
const PILLARS = [
  { title: "Built around you", copy: "Cuts mapped to your face shape and the way your hair grows." },
  { title: "Botanical care", copy: "Botanical facials and hair rituals, with ammonia-free options for your roots." },
  { title: "For women & men", copy: "Two full menus, one studio. Bring whoever you like." },
  { title: "Never rushed", copy: "One artist, one guest, and a free consultation every time." },
];

const ARTISTS = [
  {
    name: "Ananya Desai",
    role: "Creative Director",
    specialty: "Precision cuts & dimensional colour",
    note: "Precision cuts, balayage and hair colour.",
    image: "/images/artist-ananya.jpg",
    position: "object-top",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Rohan Mehta",
    role: "Senior Style Director",
    specialty: "Men's grooming & texture",
    note: "Tailored men's cuts, beard trims and scalp care.",
    image: "/images/artist-rohan.jpg",
    position: "object-center",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Meera Kapoor",
    role: "Bridal & Beauty Artist",
    specialty: "HD makeup & skin prep",
    note: "Bridal and occasion makeup, upstyles and draping.",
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
    treatment: "Balayage",
    treatmentId: "w-balayage",
    image: "/images/look-hair.jpg",
  },
  {
    quote:
      "My bridal makeup looked like real skin — soft, luminous, and it lasted beautifully from the ceremony to the last dance.",
    author: "Kavya Shah",
    tag: "Women · Bridal",
    treatment: "Wedding & Reception Makeup",
    treatmentId: "w-bridal",
    image: "/images/look-bridal.jpg",
  },
  {
    quote:
      "Sixty unhurried minutes and my skin looked rested for a week. The most calming facial I have had in Ahmedabad.",
    author: "Nisha Mehta",
    tag: "Women · Skin",
    treatment: "NextGen Signature Facial",
    treatmentId: "w-facial",
    image: "/images/photo-skin.jpg",
  },
];

/* Lookbook — every look can be enquired about on WhatsApp. `step` staggers the
   row and `depth` is how far each picture travels against the scroll. */
const LOOKBOOK = [
  { src: "/images/look-hair.jpg", tag: "Women · Cut & Styling", title: "Soft Cashmere Waves", step: "", depth: "[--depth:10px] lg:[--depth:26px]" },
  { src: "/images/photo-hair.jpg", tag: "Women · Gloss & Tone", title: "High-Gloss Long Layers", step: "mt-10 lg:mt-24", depth: "[--depth:22px] lg:[--depth:64px]" },
  { src: "/images/look-bridal.jpg", tag: "Women · Bridal", title: "Pearl Bridal Glow", step: "lg:mt-8", depth: "[--depth:10px] lg:[--depth:38px]" },
  { src: "/images/proto-nails.jpg", tag: "Women · Nail Art", title: "Blush Gel Finish", step: "mt-10 lg:mt-32", depth: "[--depth:22px] lg:[--depth:78px]" },
];

/* Animated (PulsoIcon) — played by the parent control's hover / focus */
type IconProps = { className?: string; ref?: Ref<IconHandle> };
const ArrowRight = ({ className = "w-4 h-4", ref }: IconProps) => (
  <PArrowRight ref={ref} className={className} strokeWidth={HAIRLINE} aria-hidden="true" />
);
const ArrowLeft = ({ className = "w-4 h-4", ref }: IconProps) => (
  <PArrowLeft ref={ref} className={className} strokeWidth={HAIRLINE} aria-hidden="true" />
);
const CloseIcon = ({ className = "w-4 h-4" }: IconProps) => (
  <X className={className} strokeWidth={HAIRLINE} aria-hidden="true" />
);

/* Review carousel arrow: hover plays it, and every press replays it (touch included) */
function ReviewNavButton({ label, dir, onStep }: { label: string; dir: -1 | 1; onStep: (dir: -1 | 1) => void }) {
  const [iconRef, playIcon] = useIconPress();
  const ArrowIcon = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        onStep(dir);
        playIcon();
      }}
      className="w-12 h-12 rounded-full border border-brand-champagne-blush/50 text-brand-champagne-blush flex items-center justify-center hover:bg-brand-eucalyptus hover:border-brand-eucalyptus hover:text-brand-mulberry-wine transition-colors duration-500 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-brand-champagne-blush"
    >
      <ArrowIcon ref={iconRef} />
    </button>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ===========================================================================
 * Page
 * ========================================================================= */
export default function SalonLanding({ page = "home" }: { page?: "home" | "services" }) {
  const isHome = page === "home";
  const [review, setReview] = useState(0);
  const [activeArtist, setActiveArtist] = useState(0);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(""); // the message, once written
  const [selectedService, setSelectedService] = useState<ServiceOption>("Haircuts & Styling");
  const [selectedArtist, setSelectedArtist] = useState("Any available artist");
  const [bookingName, setBookingName] = useState("");

  const [inquirySent, setInquirySent] = useState(""); // the message, once written
  const [inquiryName, setInquiryName] = useState("");

  /* "Add to visit" itinerary built from the treatment menu */
  const [itinerary, setItinerary] = useState<string[]>([]);
  const toggleTreatment = (id: string) =>
    setItinerary((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const visit = itinerary.map((id) => TREATMENTS.find((t) => t.id === id)!).filter(Boolean);

  useEffect(() => {
    const t = window.setTimeout(() => setReview((r) => (r + 1) % REVIEWS.length), 7000);
    return () => window.clearTimeout(t);
  }, [review]);

  /* Escape closes the booking drawer */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Lock page scroll behind the drawer */
  useEffect(() => {
    document.body.style.overflow = bookingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen]);

  const openBooking = (service: ServiceOption = "Haircuts & Styling", artist = "Any available artist") => {
    setSelectedService(service);
    setSelectedArtist(artist);
    setBookingSubmitted("");
    setBookingOpen(true);
  };

  /* "Book this exact ritual" — adds the treatment to the visit and opens booking */
  const bookRitual = (id: string) => {
    setItinerary((list) => (list.includes(id) ? list : [...list, id]));
    openBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-on-surface font-brand-body">
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-mulberry-wine focus:text-brand-champagne-blush focus:px-5 focus:py-3 font-brand-body text-sm">
        Skip to content
      </a>
      <SiteHeader hero onBook={() => openBooking()} />

      <main id="top" className="flex-1">
        {/* ================= HERO ================= */}
        {/* Home: the four-guest line-up. Services: the one-craft-at-a-time scroll story. */}
        {isHome ? <HomeHero onBook={() => openBooking()} /> : <ScrollHero onBook={() => openBooking()} />}

        {/* ================= THE NEXTGEN DIFFERENCE ================= */}
        {/* A statement, not a row of cards: the promise at full size on the left, the four
            reasons as a numbered index on the right, the figures on one quiet line below. */}
        {isHome && (
        <section id="difference" className={`scroll-mt-[68px] bg-brand-surface ${SECTION}`}>
          <div className={CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
              <div className="lg:col-span-7 flex flex-col gap-8">
                <Eyebrow>Why NextGen</Eyebrow>
                <Heading lines={["We ask first.", "Then we get to work."]} className={`${DISPLAY} text-[clamp(36px,5vw,72px)] text-brand-mulberry-wine`} />
                <p className={`reveal ${LEAD} max-w-[460px]`}>
                  Every visit starts with a conversation, so what you leave with actually works for you.
                </p>
              </div>

              <ol className={`lg:col-span-5 lg:pt-3 border-b ${HAIR}`}>
                {PILLARS.map((pl, i) => (
                  <li key={pl.title} className={`reveal grid grid-cols-[44px_1fr] gap-x-4 py-6 border-t ${HAIR}`}>
                    <span className={`${LABEL} pt-2 text-brand-wine-80 tabular-nums`} aria-hidden="true">{pad(i + 1)}</span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className={H3}>{pl.title}</h3>
                      <p className={BODY}>{pl.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="reveal mt-20 md:mt-28 grid grid-cols-2 sm:grid-cols-3 gap-y-10">
              {STATS.map((st, i) => (
                <div key={st.label} className={`flex flex-col gap-3 ${["", "pl-6 sm:pl-8 border-l", "max-sm:col-span-2 sm:pl-8 sm:border-l"][i]} ${HAIR}`}>
                  <dt className={`order-2 ${LABEL} text-brand-on-surface-variant`}>{st.label}</dt>
                  <dd className="order-1 font-brand-display text-[clamp(38px,4.6vw,64px)] leading-none text-brand-mulberry-wine">{st.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        )}

        {/* ================= SERVICES / TREATMENT MENU ================= */}
        <TreatmentMenu itinerary={itinerary} onToggle={toggleTreatment} tone={isHome ? "blush" : "ivory"} />
        {!isHome && <MenuGuide />}

        {isHome && (
          <>
        {/* ================= STORY ================= */}
        {/* Two pictures on different planes: the portrait pans inside its frame while the
            studio picture in front of it travels faster, so the pair reads as depth. */}
        <section id="story" className={`scroll-mt-[68px] bg-brand-surface ${SECTION} overflow-hidden`}>
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center`}>
            <div className="lg:col-span-6 relative pb-16 sm:pb-24">
              <div className="unveil relative w-[80%] aspect-[4/5] overflow-hidden bg-brand-champagne-blush">
                <Image src="/images/photo-hair.jpg" alt="Model with long, glossy waves styled at NextGen Salon" fill sizes="(max-width: 1024px) 80vw, 40vw" className="pan object-cover object-[35%_center]" />
              </div>
              <div className="depth [--depth:28px] lg:[--depth:70px] absolute right-0 bottom-0 w-[44%] aspect-[4/5] overflow-hidden bg-brand-champagne-blush shadow-[0_30px_60px_-30px_rgba(95,44,46,0.45)]">
                <Image src="/images/proto-studio.jpg" alt="The NextGen studio floor" fill sizes="(max-width: 1024px) 44vw, 22vw" className="object-cover" />
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-7">
              <Eyebrow>Our Story</Eyebrow>
              <Heading lines={["Beauty is personal.", "So is every visit."]} className={H2} />
              <p className={`reveal ${LEAD}`}>
                NextGen Salon is a hair and beauty studio in Bodakdev with everything under one roof:
                hair, skin, makeup and nails. Come for one thing or make a day of it, without changing
                address.
              </p>
              <p className={`reveal ${BODY}`}>
                We listen before we pick up the scissors. You won&rsquo;t get a trend pushed on you.
                You&rsquo;ll get a look that suits you, done properly.
              </p>
              <div className={`reveal flex flex-wrap items-center justify-between gap-6 pt-6 border-t ${HAIR}`}>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                    <Image src="/images/artist-ananya.jpg" alt="" fill sizes="56px" className="object-cover object-top" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="font-brand-headline text-[22px] leading-none text-brand-mulberry-wine">Ananya Desai</span>
                    <span className={`${LABEL} text-brand-on-surface-variant`}>Founder &amp; Creative Director</span>
                  </div>
                </div>
                <Link href="/about" className={TEXT_LINK}>
                  <span className="link-line pb-1">Read our story</span>
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ARTISTS ================= */}
        {/* The names are the interface: pointing at one brings that artist into the frame. */}
        <section id="artists" className={`scroll-mt-[68px] bg-brand-surface ${SECTION}`}>
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-end`}>
            <div className="lg:col-span-5 unveil">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-champagne-blush">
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
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-8">
              <Eyebrow>The Artists</Eyebrow>
              <Heading lines="Choose your artist." className={H2} />
              <p className={`reveal ${BODY} max-w-[520px]`}>
                Each of our artists has a speciality. Pick a name to book with them directly, or let
                us match you to the right one.
              </p>

              <ul className={`reveal border-b ${HAIR}`}>
                {ARTISTS.map((a, i) => {
                  const on = i === activeArtist;
                  return (
                    <li key={a.name} className={`border-t ${HAIR}`}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveArtist(i)}
                        onFocus={() => setActiveArtist(i)}
                        onClick={() => openBooking(a.service, a.name)}
                        className="group w-full text-left py-5 grid grid-cols-[1fr_auto] items-center gap-4 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-mulberry-wine"
                      >
                        <span className="flex flex-col gap-2 min-w-0">
                          <span className={`font-brand-display text-[28px] sm:text-[36px] leading-[1.1] transition-colors duration-500 ${on ? "text-brand-mulberry-wine" : "text-brand-wine-80"}`}>{a.name}</span>
                          <span className="font-brand-body text-[15px] leading-[1.5] text-brand-on-surface-variant">
                            {a.role} · {a.specialty}
                          </span>
                          <span className="sr-only">{a.note}</span>
                        </span>
                        <span className={`inline-flex items-center gap-3 ${LABEL} text-brand-mulberry-wine transition-opacity duration-500 ${on ? "opacity-100" : "opacity-40"}`}>
                          Book <ArrowRight />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <Link href="/artists" className={`${TEXT_LINK} self-start`}>
                <span className="link-line pb-1">Meet the artists</span>
                <ArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        {/* The page's one dark scene: Wine, with the quote set large enough to be the picture. */}
        <section id="reviews" className={`scroll-mt-[68px] bg-brand-mulberry-wine text-brand-champagne-blush ${SECTION}`}>
          <div className={CONTAINER}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-6">
                <Eyebrow tone="light">Guest Reviews</Eyebrow>
                <Heading lines="Straight from the chair." className={`${H2} !text-brand-champagne-blush`} />
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {([
                  { label: "Previous review", dir: -1 },
                  { label: "Next review", dir: 1 },
                ] as const).map((b) => (
                  <ReviewNavButton
                    key={b.label}
                    label={b.label}
                    dir={b.dir}
                    onStep={(d) => setReview((r) => (r + d + REVIEWS.length) % REVIEWS.length)}
                  />
                ))}
              </div>
            </div>

            <div className="reveal mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
              <div className="md:col-span-4 flex justify-center md:justify-start">
                <div className="relative w-full max-w-[280px]">
                  <div className="relative aspect-[4/5] rounded-t-full overflow-hidden bg-brand-wine-80">
                    {REVIEWS.map((r, i) => (
                      <Image
                        key={r.author}
                        src={r.image}
                        alt={i === review ? r.author : ""}
                        fill
                        sizes="280px"
                        className={`object-cover transition-[opacity,scale] duration-1000 ease-out ${i === review ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
                      />
                    ))}
                  </div>
                  <span className={`block mt-4 text-center ${LABEL} text-brand-champagne-blush/75`}>{REVIEWS[review].tag}</span>
                </div>
              </div>

              <figure key={review} className="md:col-span-8 fade-swap flex flex-col gap-7">
                <span className="text-brand-champagne-blush text-sm tracking-[0.3em]" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote className={`${DISPLAY} text-[clamp(24px,2.9vw,42px)] leading-[1.28] text-pretty`}>
                  &ldquo;{REVIEWS[review].quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-brand-champagne-blush/20">
                  <span className="flex flex-col gap-1.5">
                    <span className="font-brand-headline text-[22px] leading-none">{REVIEWS[review].author}</span>
                    <span className="font-brand-body text-[15px] text-brand-champagne-blush/75">{REVIEWS[review].treatment}</span>
                  </span>
                  <button type="button" onClick={() => bookRitual(REVIEWS[review].treatmentId)} className={`${BTN_BLUSH} px-7 py-4`}>
                    Book this treatment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </figcaption>
              </figure>
            </div>

            {/* Selector */}
            <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-x-8" role="tablist" aria-label="Reviews">
              {REVIEWS.map((r, i) => {
                const on = i === review;
                return (
                  <button
                    key={r.author}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setReview(i)}
                    className={`relative text-left flex items-center gap-4 py-4 border-t border-brand-champagne-blush/20 transition-opacity duration-500 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne-blush ${on ? "opacity-100" : "opacity-55 hover:opacity-100"}`}
                  >
                    <span className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
                      <Image src={r.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="flex flex-col gap-1.5 min-w-0">
                      <span className="font-brand-headline text-[19px] leading-none">{r.author}</span>
                      <span className="font-brand-body text-[13px] text-brand-champagne-blush/75 truncate">{r.tag}</span>
                    </span>
                    {on && <span key={review} className="hero-progress absolute left-0 -top-px h-px w-full bg-brand-eucalyptus" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= LOOKBOOK ================= */}
        {/* Photography first: no card frames. The four pictures hang at different heights
            and travel at different rates, so the row has depth as it passes. */}
        <section id="gallery" className={`scroll-mt-[68px] bg-brand-surface ${SECTION} overflow-hidden`}>
          <div className={CONTAINER}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="flex flex-col gap-6">
                <Eyebrow>The Lookbook</Eyebrow>
                <Heading lines="See a look. Make it yours." className={H2} />
                <p className={`reveal ${BODY} max-w-[480px]`}>
                  Spotted one you like? Message us on WhatsApp and we&rsquo;ll adapt it to your hair, skin and occasion.
                </p>
              </div>
              <div className="reveal flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/gallery" className={TEXT_LINK}>
                  <span className="link-line pb-1">View the gallery</span>
                  <ArrowRight />
                </Link>
                <button type="button" onClick={() => openBooking()} className={`${BTN_WINE} px-8 py-4`}>
                  Book your look
                </button>
              </div>
            </div>

            <div className="mt-14 lg:mt-20 pb-6 lg:pb-16 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
              {LOOKBOOK.map((l) => (
                <article key={l.title} className={`depth ${l.depth} ${l.step} group flex flex-col`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-brand-champagne-blush">
                    <Image src={l.src} alt={l.title} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" />
                  </div>
                  <div className="pt-4 flex flex-col gap-1.5">
                    <h3 className="font-brand-headline text-[19px] md:text-[22px] leading-tight text-brand-mulberry-wine">{l.title}</h3>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <span className="font-brand-body text-[14px] text-brand-on-surface-variant">{l.tag}</span>
                      <a
                        href={whatsappLink(`Hello NextGen Salon, I love the "${l.title}" look from your lookbook. Could you tell me more?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${l.title} on WhatsApp`}
                        className={`shrink-0 inline-flex items-center gap-2 py-1 max-lg:relative max-lg:after:absolute max-lg:after:-inset-3 max-lg:after:content-[''] ${LABEL} text-brand-mulberry-wine`}
                      >
                        <WhatsAppIcon className="w-4 h-4" />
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
        <section id="visit" className="scroll-mt-[68px] bg-brand-champagne-blush text-brand-mulberry-wine">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[340px] lg:min-h-[680px] overflow-hidden bg-brand-champagne-blush">
              <Image src="/images/proto-studio.jpg" alt="NextGen Salon studio interior, Bodakdev" fill sizes="(max-width: 1024px) 100vw, 50vw" className="pan object-cover" />
            </div>
            <div className="px-6 md:px-12 lg:px-16 xl:px-24 py-16 lg:py-24 flex flex-col justify-center gap-9">
              <div className="flex flex-col gap-7">
                <Eyebrow>Visit the Studio</Eyebrow>
                <Heading lines={["See you", "in Bodakdev."]} className={H2} />
              </div>

              <dl className={`reveal border-b ${HAIR}`}>
                {[
                  { k: "Address", v: "No. 54, Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad 380054" },
                  { k: "Hours", v: "Open daily · 10:00 AM – 8:30 PM" },
                  { k: "Telephone", v: PHONE_DISPLAY, href: PHONE_HREF },
                ].map((row) => (
                  <div key={row.k} className={`grid grid-cols-1 gap-1.5 sm:grid-cols-[110px_1fr] sm:gap-6 py-5 border-t ${HAIR}`}>
                    <dt className={`${LABEL} text-brand-on-surface-variant pt-1`}>{row.k}</dt>
                    <dd className="font-brand-body text-[16px] leading-[1.7] text-brand-on-surface tabular-nums">
                      {row.href ? (
                        <a href={row.href} className="link-line pb-0.5 text-brand-mulberry-wine">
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
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`${BTN_GHOST} px-8 py-4`}>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className={`scroll-mt-[68px] bg-brand-surface ${SECTION}`}>
          <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-16`}>
            <div className="lg:col-span-5 flex flex-col gap-8">
              <Eyebrow>Get in Touch</Eyebrow>
              <Heading lines="Talk to us." className={H2} />
              <p className={`reveal ${BODY} max-w-[400px]`}>
                Bridal packages, treatments, availability, anything at all. Leave a note and
                it opens in WhatsApp, ready to send.
              </p>
              <div className="reveal flex flex-col gap-3 pt-2">
                <span className={`${LABEL} text-brand-on-surface-variant`}>Or call us</span>
                <a href={PHONE_HREF} className="self-start font-brand-display text-[clamp(30px,3.2vw,44px)] leading-none text-brand-mulberry-wine tabular-nums link-line pb-2">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              {!inquirySent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    const message = [
                      f.get("service")
                        ? `Hello, I would like to enquire about ${f.get("service")} at NextGen Salon.`
                        : "Hello, I have an enquiry for NextGen Salon.",
                      `Name: ${inquiryName.trim()}`,
                      `Phone: ${f.get("phone")}`,
                      f.get("message") && `Message: ${f.get("message")}`,
                    ].filter(Boolean).join("\n");
                    setInquirySent(message);
                    openWhatsApp(message);
                  }}
                  className="reveal grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8"
                >
                  <div>
                    <label htmlFor="inq-name" className={FIELD_LABEL}>Name</label>
                    <input id="inq-name" autoComplete="name" required value={inquiryName} onChange={(e) => setInquiryName(e.target.value)} placeholder="Your full name" className={FIELD} />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className={FIELD_LABEL}>Phone</label>
                    <input id="inq-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91" className={FIELD} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-service" className={FIELD_LABEL}>Interested in</label>
                    <select id="inq-service" name="service" className={`${FIELD} field-select cursor-pointer`} defaultValue="">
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
                    <textarea id="inq-msg" name="message" rows={3} placeholder="Tell us a little about what you have in mind" className={`${FIELD} resize-none`} />
                  </div>
                  <div className="sm:col-span-2 pt-2">
                    <button type="submit" className={`${BTN_WINE} px-10 py-[18px]`}>
                      Send Enquiry
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="fade-swap flex flex-col items-start gap-6 py-10">
                  <Image src="/images/monogram-wine.png" alt="" width={504} height={518} className="w-12 h-auto" />
                  <p className={`${DISPLAY} text-[32px] text-brand-mulberry-wine`}>Thank you, {inquiryName}.</p>
                  <p className={BODY}>
                    WhatsApp should now be open with your enquiry written out. Press send there to reach us.
                  </p>
                  <a href={whatsappLink(inquirySent)} target="_blank" rel="noopener noreferrer" className={`${BTN_WINE} px-8 py-4`}>
                    <WhatsAppIcon />
                    Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* ================= VISIT BAR (appears once treatments are added) ================= */}
      {visit.length > 0 && !bookingOpen && (
        <>
          <div className="h-24" aria-hidden="true" />
          <div className="fade-swap fixed bottom-0 inset-x-0 z-30 bg-brand-mulberry-wine text-brand-champagne-blush border-t border-brand-champagne-blush/20" role="region" aria-label="Your visit">
            <div className={`${CONTAINER} py-4 flex items-center justify-between gap-6`}>
              <div className="flex items-center gap-5 min-w-0">
                <Image src="/images/monogram-rosegold.png" alt="" width={504} height={518} className="hidden sm:block w-10 h-auto" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className={`${LABEL} text-brand-eucalyptus`}>Your visit</span>
                  <span className="font-brand-body font-light text-sm text-brand-champagne-blush truncate">
                    {visit.length} {visit.length === 1 ? "treatment" : "treatments"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-5 sm:gap-8 shrink-0">
                <a
                  href={whatsappLink(enquiryMessage(visit.map((t) => enquiryName(t))))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hidden md:inline-flex items-center gap-2 ${LABEL} text-brand-champagne-blush`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span className="link-line pb-1">Enquire on WhatsApp</span>
                </a>
                <button type="button" onClick={() => setItinerary([])} className={`hidden sm:inline ${LABEL} text-brand-champagne-blush/80 hover:text-brand-eucalyptus link-line pb-1 cursor-pointer`}>
                  Clear
                </button>
                <button type="button" onClick={() => openBooking()} className={`${BTN_BLUSH} px-5 sm:px-7 py-3.5`}>
                  <span className="sm:hidden">Book</span>
                  <span className="hidden sm:inline">Book this visit</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <FloatingWhatsApp hidden={visit.length > 0 || bookingOpen} />

      {/* ================= BOOKING DRAWER ================= */}
      {bookingOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button type="button" aria-label="Close booking" onClick={() => setBookingOpen(false)} className="drawer-backdrop absolute inset-0 bg-brand-mulberry-wine/50 backdrop-blur-[2px] cursor-default" />
          <div className="drawer-panel relative w-full max-w-[500px] h-full bg-brand-surface text-brand-mulberry-wine overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-8 md:px-12 pt-8">
              <Image src="/images/monogram-wine.png" alt="" width={504} height={518} className="w-10 h-auto" />
              <button type="button" onClick={() => setBookingOpen(false)} aria-label="Close" className="p-2 -mr-2 text-brand-mulberry-wine cursor-pointer">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="px-8 md:px-12 pt-12 pb-12 flex-1 flex flex-col">
              {!bookingSubmitted ? (
                <>
                  <Eyebrow>Book a Visit</Eyebrow>
                  <h3 id="booking-title" className={`${DISPLAY} mt-6 text-[40px] text-brand-mulberry-wine`}>
                    Book your visit.
                  </h3>
                  <p className={`${BODY} mt-4`}>
                    A few details is all we need. We&rsquo;ll confirm your time personally.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = new FormData(e.currentTarget);
                      const message = [
                        "Hello, I would like to request an appointment at NextGen Salon.",
                        ...(visit.length > 0 ? ["Services:", ...visit.map((t) => `• ${enquiryName(t)}`)] : [`Service: ${selectedService}`]),
                        `Artist: ${selectedArtist}`,
                        `Preferred date: ${f.get("date")}`,
                        `Name: ${bookingName.trim()}`,
                        `Phone: ${f.get("phone")}`,
                      ].join("\n");
                      setBookingSubmitted(message);
                      openWhatsApp(message);
                    }}
                    className="mt-12 flex flex-col gap-9"
                  >
                    {visit.length > 0 ? (
                      <div>
                        <span className={FIELD_LABEL}>Your visit</span>
                        <ul className="mt-3 border-t border-brand-mulberry-wine/15">
                          {visit.map((t) => (
                            <li key={t.id} className="py-4 border-b border-brand-mulberry-wine/15 flex items-start justify-between gap-4">
                              <div className="flex flex-col gap-1">
                                <span className="font-brand-headline text-lg leading-snug text-brand-mulberry-wine">{t.name}</span>
                                <span className="font-brand-body text-xs text-brand-on-surface-variant">
                                  {t.gender} · {t.category}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <button type="button" onClick={() => toggleTreatment(t.id)} aria-label={`Remove ${t.name}`} className="p-1 text-brand-on-surface-variant hover:text-brand-mulberry-wine cursor-pointer">
                                  <CloseIcon className="w-4 h-4" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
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
                        <input id="bk-date" name="date" type="date" required className={FIELD} />
                      </div>
                      <div>
                        <label htmlFor="bk-phone" className={FIELD_LABEL}>Phone</label>
                        <input id="bk-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91" className={FIELD} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bk-name" className={FIELD_LABEL}>Name</label>
                      <input id="bk-name" autoComplete="name" required value={bookingName} onChange={(e) => setBookingName(e.target.value)} placeholder="Your full name" className={FIELD} />
                    </div>
                    <button type="submit" className={`${BTN_WINE} mt-4 w-full py-5`}>
                      Request Appointment
                    </button>
                  </form>
                </>
              ) : (
                <div className="fade-swap flex flex-col gap-6 pt-6">
                  <Eyebrow>Ready to send</Eyebrow>
                  <h3 id="booking-title" className={`${DISPLAY} text-[36px] text-brand-mulberry-wine`}>
                    Thank you, {bookingName}.
                  </h3>
                  <p className={BODY}>
                    WhatsApp should now be open with your request written out. Press send there to reach us. Nothing is booked
                    until we reply to agree a time.
                  </p>
                  <a href={whatsappLink(bookingSubmitted)} target="_blank" rel="noopener noreferrer" className={`${BTN_WINE} self-start mt-4 px-8 py-4`}>
                    <WhatsAppIcon />
                    Open WhatsApp
                  </a>
                  <button type="button" onClick={() => setBookingOpen(false)} className={`${BTN_GHOST} self-start px-10 py-4`}>
                    Close
                  </button>
                </div>
              )}

              <div className="mt-auto pt-14 flex flex-col gap-2">
                <span className={`${LABEL} text-brand-on-surface-variant`}>Prefer to talk?</span>
                <a href={PHONE_HREF} className="font-brand-body text-base text-brand-mulberry-wine tabular-nums link-line self-start pb-0.5 max-lg:relative max-lg:after:absolute max-lg:after:-inset-y-3 max-lg:after:-inset-x-2 max-lg:after:content-['']">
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
