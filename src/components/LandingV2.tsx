"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ServiceOption =
  | "Haircuts & Styling"
  | "Clinical Skin Care"
  | "Nail Art & Extensions"
  | "Bridal & Occasion Makeup";

const HERO_CAROUSEL = [
  {
    src: "/images/v2-hero.jpg",
    alt: "Stylist finishing glossy waves at NextGen Salon",
    eyebrow: "Luxury Unisex Studio · Bodakdev",
  },
  {
    src: "/images/proto-skin.jpg",
    alt: "Clinical skin care and rose-quartz botanical facial ritual",
    eyebrow: "Clinical Skin Care · Botanical Rituals",
  },
  {
    src: "/images/v2-hero-makeup.jpg",
    alt: "Bridal and occasion soft-glam makeup artistry",
    eyebrow: "Bridal & Occasion · Makeup Artistry",
  },
  {
    src: "/images/v2-hero-nails.jpg",
    alt: "Champagne blush and rose-gold bespoke nail art",
    eyebrow: "Bespoke Nail Art · Spa Manicure",
  },
];

const SERVICE_HIGHLIGHTS: Array<{
  icon: string;
  title: ServiceOption;
  description: string;
}> = [
  {
    icon: "content_cut",
    title: "Haircuts & Styling",
    description:
      "Precision cuts, dimensional colour, keratin rituals, and effortless blowouts tailored to you.",
  },
  {
    icon: "spa",
    title: "Clinical Skin Care",
    description:
      "Botanical facials, hydra-glow rituals, and barrier-first treatments for luminous skin.",
  },
  {
    icon: "auto_awesome",
    title: "Nail Art & Extensions",
    description:
      "Minimalist gel finishes, rose-gold foil accents, and soothing spa manicures.",
  },
  {
    icon: "palette",
    title: "Bridal & Occasion Makeup",
    description:
      "Soft-glam, skin-true artistry crafted for weddings, receptions, and studio shoots.",
  },
];

const STYLISTS = [
  {
    name: "Ananya Desai",
    role: "Lead Hair Stylist",
    specialty: "Precision Cuts & Dimensional Colour",
    bio: "Known for effortless movement, tailored silhouettes, and healthy, luminous colour transformations.",
    image: "/images/proto-stylist.jpg",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Rohan Mehta",
    role: "Senior Style Director",
    specialty: "Unisex Grooming & Texture",
    bio: "Specialising in structured men's tailoring, curly hair architecture, and restorative scalp rituals.",
    image: "/images/v2-stylist-male.jpg",
    service: "Haircuts & Styling" as ServiceOption,
  },
  {
    name: "Meera Kapoor",
    role: "Bridal & Beauty Artist",
    specialty: "HD Makeup & Skin Prep",
    bio: "Creates radiant, camera-ready bridal looks and calming pre-event skin rituals.",
    image: "/images/v2-stylist-female.jpg",
    service: "Bridal & Occasion Makeup" as ServiceOption,
  },
];

const REVIEWS = [
  {
    quote:
      "Calmest studio in Bodakdev. My balayage and blowout held their shine for weeks, and the consultation felt completely unhurried.",
    author: "Rhea Patel",
    service: "Haircuts & Styling",
  },
  {
    quote:
      "Booked my bridal makeup and pre-wedding facial here. The finish looked like real skin—soft, luminous, and lasted all night.",
    author: "Kavya Shah",
    service: "Bridal & Occasion Makeup",
  },
  {
    quote:
      "Finally a unisex salon where both men's grooming and women's styling feel equally thoughtful and refined.",
    author: "Arjun Trivedi",
    service: "Clinical Skin Care",
  },
];

const GALLERY_IMAGES = [
  {
    src: "/images/proto-hair.jpg",
    alt: "Glossy dimensional brunette waves at NextGen Salon",
    label: "Luminous Layered Waves",
  },
  {
    src: "/images/proto-makeup.jpg",
    alt: "Bridal and occasion soft-glam makeup at NextGen Salon",
    label: "Radiant Bridal Glam",
  },
  {
    src: "/images/proto-nails.jpg",
    alt: "Champagne and rose-gold gel nail art at NextGen Salon",
    label: "Rose-Gold Blush Nails",
  },
  {
    src: "/images/proto-skin.jpg",
    alt: "Botanical facial and rose-quartz ritual at NextGen Salon",
    label: "Botanical Skin Ritual",
  },
];

export default function LandingV2() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [selectedService, setSelectedService] =
    useState<ServiceOption>("Haircuts & Styling");
  const [selectedStylist, setSelectedStylist] = useState("Any Available Stylist");
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");

  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_CAROUSEL.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingOpen(false);
    };
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const openBooking = (
    service: ServiceOption = "Haircuts & Styling",
    stylist = "Any Available Stylist"
  ) => {
    setSelectedService(service);
    setSelectedStylist(stylist);
    setBookingSubmitted(false);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-proto-surface text-proto-on-surface font-proto-body">
      {/* 1. TOP NAVIGATION BAR (Transparent luxury overlay over hero, Mulberry Wine on scroll) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#4A2022]/95 backdrop-blur-md border-b border-proto-rose-gold/30 shadow-[0_8px_30px_rgba(36,13,15,0.28)]"
            : "bg-gradient-to-b from-[#2A1012]/80 via-[#2A1012]/35 to-transparent border-b border-proto-rose-gold/15"
        }`}
      >
        {/* Top Timings & Location Strip */}
        <div
          className={`overflow-hidden transition-all duration-300 border-b border-proto-rose-gold/15 ${
            isScrolled ? "max-h-0 opacity-0 border-transparent" : "max-h-10 opacity-100"
          }`}
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-2 flex items-center justify-between text-[10px] sm:text-[11px] font-proto-eyebrow uppercase tracking-[0.22em] text-proto-champagne-blush/90">
            <span className="truncate">
              Bodakdev · Judges Bunglow Rd, Ahmedabad
            </span>
            <span className="inline-flex items-center gap-1.5 shrink-0 text-proto-rose-gold tabular-nums">
              <span className="material-symbols-outlined text-xs" aria-hidden="true">
                schedule
              </span>
              <span>Open Daily · 10:00 AM – 8:30 PM</span>
            </span>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex items-center py-1"
            aria-label="NextGen Salon Home"
          >
            <Image
              src="/images/logo-rosegold.png"
              alt="NextGen Salon"
              width={154}
              height={62}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-9">
            <a
              href="#top"
              className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold border-b border-proto-rose-gold pb-1 transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush/90 hover:text-proto-rose-gold transition-colors pb-1 border-b border-transparent hover:border-proto-rose-gold"
            >
              Services
            </a>
            <a
              href="#team"
              className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush/90 hover:text-proto-rose-gold transition-colors pb-1 border-b border-transparent hover:border-proto-rose-gold"
            >
              Team
            </a>
            <a
              href="#gallery"
              className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush/90 hover:text-proto-rose-gold transition-colors pb-1 border-b border-transparent hover:border-proto-rose-gold"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush/90 hover:text-proto-rose-gold transition-colors pb-1 border-b border-transparent hover:border-proto-rose-gold"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="bg-gradient-to-r from-[#ECB39B] via-[#F4CBB9] to-[#ECB39B] text-[#370D10] px-6 py-2.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase tracking-[0.18em] shadow-[0_6px_24px_rgba(236,179,155,0.22)] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
            <a
              href="tel:+918141388388"
              className="hidden lg:inline-flex items-center gap-2 text-sm font-normal text-proto-champagne-blush hover:text-proto-rose-gold transition-colors tabular-nums"
            >
              <span
                className="material-symbols-outlined text-base text-proto-rose-gold"
                aria-hidden="true"
              >
                call
              </span>
              <span>8141 388 388</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 2. FULL-SCREEN HERO CAROUSEL (Rich editorial contrast) */}
        <section className="relative min-h-screen flex items-center bg-[#2A1012] text-proto-champagne-blush overflow-hidden pt-28">
          <div className="absolute inset-0">
            {HERO_CAROUSEL.map((slide, idx) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center contrast-[1.04] saturate-[1.05] transition-opacity duration-1000 ease-out ${
                  idx === heroSlide ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            {/* Deep wine editorial vignette only on the left text zone, keeping right subjects luminous */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#2E1113]/95 via-[#4A2022]/70 via-45% to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A1012]/80 via-transparent to-[#2A1012]/40" />
          </div>

          <div className="relative w-full max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24">
            <div className="max-w-xl flex flex-col items-start gap-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-proto-rose-gold" aria-hidden="true" />
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                  {HERO_CAROUSEL[heroSlide].eyebrow}
                </span>
              </div>

              <h1 className="font-proto-display text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] tracking-[-0.5px] text-proto-champagne-blush drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)]">
                Look &amp; Feel Your Best at Our{" "}
                <span className="text-proto-rose-gold">Premier</span> Salon
              </h1>

              <span className="w-16 h-px bg-proto-rose-gold/70" aria-hidden="true" />

              <p className="font-proto-body font-light text-base sm:text-lg text-proto-champagne-blush/90 leading-[1.75] max-w-md">
                Expert hair, clinical skin care, bridal makeup, and bespoke nail artistry tailored to enhance your signature style.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#ECB39B] via-[#F4CBB9] to-[#ECB39B] text-[#370D10] px-8 py-4 rounded-[2px] font-proto-label text-proto-label-lg uppercase tracking-[0.18em] shadow-[0_10px_30px_rgba(236,179,155,0.22)] hover:brightness-105 transition-all"
                >
                  <span>Explore Services</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="backdrop-blur-md bg-[#5F2C2E]/40 text-proto-champagne-blush border border-proto-rose-gold/55 px-8 py-4 rounded-[2px] font-proto-label text-proto-label-lg uppercase tracking-[0.18em] hover:bg-[#5F2C2E]/75 hover:border-proto-rose-gold transition-all cursor-pointer"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Bottom Bar & Carousel Controls */}
          <div className="absolute bottom-7 inset-x-6 md:inset-x-12 flex items-center justify-between gap-4 text-xs text-proto-champagne-blush/85">
            <span className="hidden sm:inline font-proto-eyebrow uppercase tracking-[0.25em] text-proto-rose-gold">
              Hair · Skin · Makeup · Nails
            </span>

            <div className="flex items-center gap-3 mx-auto sm:mx-0">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setHeroSlide(
                    (prev) => (prev - 1 + HERO_CAROUSEL.length) % HERO_CAROUSEL.length
                  )
                }
                className="w-8 h-8 rounded-full border border-proto-rose-gold/40 bg-[#2E1113]/50 backdrop-blur-sm flex items-center justify-center text-proto-champagne-blush hover:border-proto-rose-gold hover:text-proto-rose-gold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">chevron_left</span>
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_CAROUSEL.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroSlide}
                    aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => setHeroSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === heroSlide
                        ? "w-8 bg-proto-rose-gold"
                        : "w-2.5 bg-proto-champagne-blush/35 hover:bg-proto-champagne-blush/65"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setHeroSlide((prev) => (prev + 1) % HERO_CAROUSEL.length)
                }
                className="w-8 h-8 rounded-full border border-proto-rose-gold/40 bg-[#2E1113]/50 backdrop-blur-sm flex items-center justify-center text-proto-champagne-blush hover:border-proto-rose-gold hover:text-proto-rose-gold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. 4-COLUMN SERVICE HIGHLIGHTS STRIP */}
        <section
          id="services"
          className="bg-proto-surface py-section border-b border-proto-outline-variant"
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="flex items-center justify-center gap-3 mb-10">
              <span className="w-6 h-px bg-proto-rose-gold" aria-hidden="true" />
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                Signature Unisex Services
              </span>
              <span className="w-6 h-px bg-proto-rose-gold" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICE_HIGHLIGHTS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => openBooking(item.title)}
                  className="group text-center bg-proto-champagne-blush hover:bg-proto-surface-warm border border-proto-outline-variant hover:border-proto-mulberry-wine rounded-[2px] p-8 flex flex-col items-center gap-3 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-proto-mulberry-wine text-proto-rose-gold flex items-center justify-center mb-1 group-hover:bg-proto-primary-container transition-colors">
                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h2 className="font-proto-headline text-xl text-proto-mulberry-wine">
                    {item.title}
                  </h2>
                  <p className="font-proto-body font-light text-sm text-proto-on-surface-variant leading-[1.7]">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SPLIT STORY SECTION ("Where Style Meets Expertise") */}
        <section className="bg-proto-champagne-blush py-section border-b border-proto-outline-variant">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden border border-proto-outline-variant">
                  <Image
                    src="/images/v2-about.jpg"
                    alt="Hairstylist finishing soft waves at NextGen Salon"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col items-start gap-5">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  Brand Essence
                </span>
                <h2 className="font-proto-headline text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-proto-mulberry-wine">
                  Where Style
                  <br />
                  Meets Expertise
                </h2>

                <span className="w-12 h-px bg-proto-rose-gold" aria-hidden="true" />

                <p className="font-proto-body font-light text-base text-proto-on-surface-variant leading-[1.7]">
                  At NextGen Salon in Bodakdev, we believe beauty is personal. Our unisex studio pairs the calm of a luxury studio with precision hair styling, clinical skin care, bridal makeup, and bespoke nail art under one roof.
                </p>

                <p className="font-proto-body text-base text-proto-mulberry-wine leading-[1.7]">
                  Every visit is unhurried, polished, and personal—so you leave feeling confident and effortlessly yourself.
                </p>

                <div className="pt-4 mt-2 border-t border-proto-outline-variant w-full flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-proto-mulberry-wine shrink-0">
                    <Image
                      src="/images/proto-stylist.jpg"
                      alt="Ananya Desai"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-proto-headline text-lg text-proto-mulberry-wine">
                      Ananya Desai
                    </div>
                    <div className="font-proto-eyebrow text-[11px] tracking-[0.18em] uppercase text-proto-on-surface-variant">
                      Creative Director · NextGen Salon
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. MEET OUR TALENTED STYLISTS (Mulberry Wine Anchor Band) */}
        <section id="team" className="bg-proto-mulberry-wine text-proto-champagne-blush py-section">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="text-center max-w-xl mx-auto mb-12 flex flex-col items-center gap-3">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                Personalised Craft
              </span>
              <h2 className="font-proto-headline text-3xl sm:text-4xl text-proto-champagne-blush">
                Meet Our Talented Stylists
              </h2>
              <span className="w-12 h-px bg-proto-rose-gold mt-1" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STYLISTS.map((stylist) => (
                <article
                  key={stylist.name}
                  className="bg-proto-champagne-blush text-proto-mulberry-wine rounded-[2px] border border-proto-rose-gold/40 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-proto-surface-warm">
                      <Image
                        src={stylist.image}
                        alt={stylist.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-1.5">
                      <h3 className="font-proto-headline text-2xl text-proto-mulberry-wine">
                        {stylist.name}
                      </h3>
                      <p className="font-proto-eyebrow text-[11px] uppercase tracking-[0.16em] text-proto-on-surface-variant font-semibold">
                        {stylist.role} · {stylist.specialty}
                      </p>
                      <p className="font-proto-body font-light text-sm text-proto-on-surface-variant leading-[1.7] pt-2">
                        {stylist.bio}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => openBooking(stylist.service, stylist.name)}
                      className="w-full bg-proto-mulberry-wine text-proto-champagne-blush py-3.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase hover:bg-proto-primary-container transition-colors cursor-pointer"
                    >
                      BOOK APPOINTMENT
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CLIENT TESTIMONIALS */}
        <section className="bg-proto-surface py-section">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="text-center max-w-xl mx-auto mb-12 flex flex-col items-center gap-2">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                4.5 ★ Rated in Bodakdev
              </span>
              <h2 className="font-proto-headline text-3xl sm:text-4xl text-proto-mulberry-wine">
                What Our Guests Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS.map((review) => (
                <div
                  key={review.author}
                  className="bg-proto-champagne-blush border border-proto-outline-variant rounded-[2px] p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-proto-mulberry-wine mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-base"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="font-proto-body font-light text-sm text-proto-mulberry-wine leading-[1.7]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-proto-outline-variant">
                    <div className="font-proto-headline text-base text-proto-mulberry-wine">
                      {review.author}
                    </div>
                    <div className="font-proto-eyebrow text-[11px] uppercase tracking-[0.14em] text-proto-on-surface-variant">
                      {review.service}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. STUDIO GALLERY */}
        <section
          id="gallery"
          className="bg-proto-champagne-blush py-section border-t border-proto-outline-variant"
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="text-center max-w-xl mx-auto mb-10 flex flex-col items-center gap-2">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                The Style Edit
              </span>
              <h2 className="font-proto-headline text-3xl sm:text-4xl text-proto-mulberry-wine">
                Inside NextGen Studio
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {GALLERY_IMAGES.map((img) => (
                <div
                  key={img.label}
                  className="group relative aspect-[3/4] rounded-[2px] overflow-hidden border border-proto-outline-variant bg-proto-mulberry-wine"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5F2C2E]/90 via-[#5F2C2E]/40 to-transparent p-4">
                    <span className="font-proto-body text-xs sm:text-sm text-proto-champagne-blush">
                      {img.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. VISIT OUR STUDIO SPLIT */}
        <section className="bg-proto-surface py-section border-t border-proto-outline-variant">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-start gap-4">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  Bodakdev Flagship
                </span>
                <h2 className="font-proto-headline text-3xl sm:text-4xl text-proto-mulberry-wine">
                  Calm &amp; Welcoming Spaces
                </h2>
                <span className="w-10 h-px bg-proto-rose-gold" aria-hidden="true" />
                <p className="font-proto-body font-light text-sm sm:text-base text-proto-on-surface-variant leading-[1.7]">
                  No. 54, Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad, Gujarat – 380054.
                </p>
                <p className="font-proto-body text-sm text-proto-mulberry-wine font-normal tabular-nums">
                  Open Daily · 10:00 AM – 8:30 PM
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://maps.google.com/?q=NextGen+Salon+Bodakdev+Ahmedabad+380054"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-proto-mulberry-wine text-proto-champagne-blush px-6 py-3.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase hover:bg-proto-primary-container transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-base text-proto-rose-gold"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="https://wa.me/918141388388"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-proto-mulberry-wine text-proto-mulberry-wine px-6 py-3.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase hover:bg-proto-champagne-blush transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative w-full aspect-[16/10] rounded-[2px] overflow-hidden border border-proto-outline-variant">
                  <Image
                    src="/images/proto-studio.jpg"
                    alt="NextGen Salon luxury interior in Bodakdev, Ahmedabad"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. GET IN TOUCH / QUICK INQUIRY BAND */}
        <section
          id="contact"
          className="bg-proto-champagne-blush py-section border-t border-proto-outline-variant"
        >
          <div className="max-w-xl mx-auto px-6 text-center">
            <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
              Concierge Desk
            </span>
            <h2 className="font-proto-headline text-3xl sm:text-4xl text-proto-mulberry-wine mt-2 mb-3">
              Get in Touch to Transform Your Look
            </h2>
            <p className="font-proto-body font-light text-sm text-proto-on-surface-variant leading-[1.7] mb-8">
              Have a question about bridal packages, hair treatments, or availability? Send us a quick note.
            </p>

            {!inquirySent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySent(true);
                }}
                className="flex flex-col gap-3 text-left"
              >
                <input
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="Your Name & Phone Number"
                  className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-4 py-3 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                />
                <textarea
                  rows={3}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Tell us what service you are looking for..."
                  className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-4 py-3 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                />
                <button
                  type="submit"
                  className="self-center mt-2 bg-proto-mulberry-wine text-proto-champagne-blush px-8 py-3.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase hover:bg-proto-primary-container transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            ) : (
              <div className="bg-proto-surface border border-proto-outline-variant rounded-[2px] p-6 text-sm text-proto-mulberry-wine">
                Thank you, {inquiryName}. Our Bodakdev concierge will reach out shortly.
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 10. MULBERRY WINE FOOTER */}
      <footer className="bg-proto-mulberry-wine text-proto-champagne-blush py-section border-t border-proto-rose-gold/25">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-proto-rose-gold/25">
            <div className="md:col-span-4 flex flex-col items-start gap-4">
              <Image
                src="/images/logo-rosegold.png"
                alt="NextGen Salon"
                width={150}
                height={60}
                className="h-11 w-auto object-contain"
              />
              <p className="font-proto-body font-light text-xs text-proto-champagne-blush/90 leading-[1.7] max-w-xs">
                Refined, warm and quietly confident unisex hair, skin, bridal makeup, and nail art studio in Bodakdev, Ahmedabad.
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-2.5 text-xs">
              <span className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold mb-1">
                Explore
              </span>
              <a href="#top" className="text-proto-champagne-blush/90 hover:text-proto-rose-gold">
                Home
              </a>
              <a href="#services" className="text-proto-champagne-blush/90 hover:text-proto-rose-gold">
                Services
              </a>
              <a href="#team" className="text-proto-champagne-blush/90 hover:text-proto-rose-gold">
                Stylists
              </a>
              <a href="#gallery" className="text-proto-champagne-blush/90 hover:text-proto-rose-gold">
                Gallery
              </a>
            </div>
            <div className="md:col-span-3 flex flex-col gap-2 text-xs">
              <span className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold mb-1">
                Services
              </span>
              <span className="text-proto-champagne-blush/90">Haircuts &amp; Styling</span>
              <span className="text-proto-champagne-blush/90">Clinical Skin Care</span>
              <span className="text-proto-champagne-blush/90">Bridal &amp; Occasion Makeup</span>
              <span className="text-proto-champagne-blush/90">Nail Art &amp; Extensions</span>
            </div>
            <div className="md:col-span-3 flex flex-col gap-2 text-xs">
              <span className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold mb-1">
                Contact
              </span>
              <a
                href="tel:+918141388388"
                className="text-proto-champagne-blush hover:text-proto-rose-gold tabular-nums text-sm"
              >
                +91 8141 388 388
              </a>
              <span className="text-proto-champagne-blush/85 leading-[1.6]">
                No. 54, Spring Field, Judges Bunglow Rd, Bodakdev, Ahmedabad 380054
              </span>
            </div>
          </div>
          <div className="pt-6 text-xs text-proto-champagne-blush/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© 2026 NextGen Salon, Ahmedabad. All rights reserved.</span>
            <span className="text-proto-rose-gold">Open Daily · 10:00 AM – 8:30 PM</span>
          </div>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {bookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="v2-booking-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-proto-mulberry-wine/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBookingOpen(false);
          }}
        >
          <div className="bg-proto-surface text-proto-mulberry-wine w-full max-w-md rounded-[2px] border border-proto-outline-variant p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant">
                  NextGen Salon · Bodakdev
                </span>
                <h3 id="v2-booking-title" className="font-proto-headline text-2xl text-proto-mulberry-wine">
                  Book Your Appointment
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setBookingOpen(false)}
                className="w-9 h-9 rounded-full border border-proto-outline-variant flex items-center justify-center text-proto-mulberry-wine hover:bg-proto-champagne-blush cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {!bookingSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingSubmitted(true);
                }}
                className="flex flex-col gap-3.5"
              >
                <div>
                  <label className="block font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant mb-1">
                    Service
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value as ServiceOption)}
                    className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-3 py-2 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none"
                  >
                    <option value="Haircuts & Styling">Haircuts &amp; Styling</option>
                    <option value="Clinical Skin Care">Clinical Skin Care</option>
                    <option value="Nail Art & Extensions">Nail Art &amp; Extensions</option>
                    <option value="Bridal & Occasion Makeup">Bridal &amp; Occasion Makeup</option>
                  </select>
                </div>

                <div>
                  <label className="block font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant mb-1">
                    Preferred Stylist
                  </label>
                  <select
                    value={selectedStylist}
                    onChange={(e) => setSelectedStylist(e.target.value)}
                    className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-3 py-2 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none"
                  >
                    <option>Any Available Stylist</option>
                    {STYLISTS.map((s) => (
                      <option key={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-3 py-2 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-3 py-2 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface px-3 py-2 text-sm text-proto-mulberry-wine focus:border-proto-mulberry-wine focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-proto-mulberry-wine text-proto-champagne-blush py-3.5 rounded-[2px] font-proto-label text-proto-label-lg uppercase hover:bg-proto-primary-container transition-colors cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </form>
            ) : (
              <div className="flex flex-col gap-4 py-2">
                <p className="font-proto-body text-sm text-proto-mulberry-wine leading-[1.7]">
                  Thank you, {bookingName}. Your {selectedService} request with {selectedStylist} has been received. Our concierge will confirm shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="self-start font-proto-label text-proto-label-lg uppercase text-proto-mulberry-wine underline underline-offset-4 decoration-proto-rose-gold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
