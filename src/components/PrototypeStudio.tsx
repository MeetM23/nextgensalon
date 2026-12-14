"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ServiceCategory =
  | "Skin Care"
  | "Hair Styling"
  | "Makeup Artistry"
  | "Nail Art";

interface HeroSlide {
  src: string;
  alt: string;
  tab: string;
  caption: string;
}

interface ServiceCardData {
  id: string;
  eyebrow: string;
  title: string;
  category: ServiceCategory;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  menuItems: string[];
}

interface DifferenceItem {
  title: string;
  detail: string;
}

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<ServiceCategory, "Skin Care">;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/proto-studio.jpg",
    alt: "NextGen Salon interior in Bodakdev, Ahmedabad with arched rose-gold mirrors and mulberry velvet styling chairs",
    tab: "STUDIO",
    caption: "Bodakdev Flagship Studio · Judges Bunglow Road",
  },
  {
    src: "/images/proto-skin.jpg",
    alt: "Personalised skin care and botanical facial ritual at NextGen Salon",
    tab: "SKIN",
    caption: "01 · Personalised Skin Care & Botanical Rituals",
  },
  {
    src: "/images/proto-hair.jpg",
    alt: "Glossy layered hair transformation at NextGen Salon",
    tab: "HAIR",
    caption: "02 · Precision Haircuts & Luminous Transformations",
  },
  {
    src: "/images/proto-makeup.jpg",
    alt: "Bridal and occasion makeup artistry at NextGen Salon",
    tab: "MAKEUP",
    caption: "03 · Bridal & Occasion Makeup Artistry",
  },
];

const SERVICES: ServiceCardData[] = [
  {
    id: "menu-skin",
    eyebrow: "01 · SKIN CARE",
    title: "Skin Care",
    category: "Skin Care",
    description:
      "Refresh, rejuvenate, and give your skin the care it deserves with personalised beauty and skincare services.",
    ctaLabel: "DISCOVER SKIN SERVICES",
    imageSrc: "/images/proto-skin.jpg",
    imageAlt: "Skin Care and botanical facial treatments at NextGen Salon",
    menuItems: [
      "Signature Hydra-Glow Facial · 60 min",
      "Botanical Brightening Ritual · 45 min",
      "D-Tan & Soothing Cleanup · 40 min",
    ],
  },
  {
    id: "menu-hair",
    eyebrow: "02 · HAIR",
    title: "Hair",
    category: "Hair Styling",
    description:
      "From stylish haircuts to beautiful transformations, discover a look that complements your personality.",
    ctaLabel: "DISCOVER HAIR SERVICES",
    imageSrc: "/images/proto-hair.jpg",
    imageAlt: "Hair styling and transformations at NextGen Salon",
    menuItems: [
      "Precision Cut & Styling · 60 min",
      "Dimensional Balayage & Gloss · 150 min",
      "Keratin & Hair Spa Ritual · 90 min",
    ],
  },
  {
    id: "menu-makeup",
    eyebrow: "03 · MAKEUP",
    title: "Makeup",
    category: "Makeup Artistry",
    description:
      "Celebrate every occasion with makeup looks that enhance your features and bring your desired look to life.",
    ctaLabel: "DISCOVER MAKEUP SERVICES",
    imageSrc: "/images/proto-makeup.jpg",
    imageAlt: "Bridal and occasion makeup artistry at NextGen Salon",
    menuItems: [
      "Bridal & Sangeet HD Look · 120 min",
      "Soft-Glam Party Makeup · 75 min",
      "Draping & Hair Styling · 45 min",
    ],
  },
  {
    id: "menu-nails",
    eyebrow: "04 · NAIL ART",
    title: "Nail Art",
    category: "Nail Art",
    description:
      "Express your style with beautiful nail designs, elegant finishes, and creative details.",
    ctaLabel: "DISCOVER NAIL SERVICES",
    imageSrc: "/images/proto-nails.jpg",
    imageAlt: "Luxury nail art and manicure finishes at NextGen Salon",
    menuItems: [
      "Gel Polish & Rose-Gold Foil · 60 min",
      "Acrylic / Soft-Gel Extensions · 90 min",
      "Spa Manicure & Pedicure · 75 min",
    ],
  },
];

const DIFFERENCES: DifferenceItem[] = [
  {
    title: "Unisex beauty services under one roof.",
    detail:
      "Dedicated grooming and styling suites for both men and women, designed for privacy and comfort.",
  },
  {
    title: "Personalised attention for every client.",
    detail:
      "Every session starts with a one-on-one consultation tailored to your hair texture, skin tone, and lifestyle.",
  },
  {
    title: "A welcoming and comfortable salon experience.",
    detail:
      "Unhurried pacing, warm hospitality, and calm interiors in the heart of Bodakdev, Ahmedabad.",
  },
  {
    title: "Complete hair, skin, makeup, and nail care.",
    detail:
      "From everyday maintenance to full bridal and festive transformations—all seamlessly coordinated.",
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "look-hair-gloss",
    src: "/images/proto-hair.jpg",
    alt: "Glossy layered hair transformation",
    title: "Luminous Layered Gloss",
    category: "Hair Styling",
  },
  {
    id: "look-makeup-glam",
    src: "/images/proto-makeup.jpg",
    alt: "Luminous bridal and occasion makeup look",
    title: "Radiant Occasion Glam",
    category: "Makeup Artistry",
  },
  {
    id: "look-nails-blush",
    src: "/images/proto-nails.jpg",
    alt: "Champagne blush and rose-gold nail art",
    title: "Rose-Gold Blush Nails",
    category: "Nail Art",
  },
  {
    id: "look-studio-finish",
    src: "/images/proto-stylist.jpg",
    alt: "Lead stylist at NextGen Salon Bodakdev",
    title: "Signature Studio Finish",
    category: "Hair Styling",
  },
];

const GALLERY_FILTERS: Array<{ label: string; value: "all" | GalleryItem["category"] }> = [
  { label: "ALL", value: "all" },
  { label: "HAIR", value: "Hair Styling" },
  { label: "MAKEUP", value: "Makeup Artistry" },
  { label: "NAILS", value: "Nail Art" },
];

export default function PrototypeStudio() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [openDiffIndex, setOpenDiffIndex] = useState<number | null>(0);
  const [galleryFilter, setGalleryFilter] = useState<"all" | GalleryItem["category"]>("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingService, setBookingService] = useState<ServiceCategory>("Skin Care");
  const [bookingGuestType, setBookingGuestType] = useState("Women's Appointment");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("10:00 AM");
  const [bookingName, setBookingName] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBookingOpen(false);
        setLightboxItem(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openBookingModal = (serviceName: ServiceCategory) => {
    setBookingService(serviceName);
    setBookingSubmitted(false);
    setBookingOpen(true);
  };

  const toggleServiceMenu = (id: string) => {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleDifference = (index: number) => {
    setOpenDiffIndex((prev) => (prev === index ? null : index));
  };

  const filteredGallery =
    galleryFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const activeSlide = HERO_SLIDES[heroIndex] ?? HERO_SLIDES[0];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-0">
      {/* HERO & NAVIGATION BAND (Mulberry Wine) */}
      <div id="home" className="bg-proto-mulberry-wine text-proto-on-mulberry-wine">
        <header className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-6 flex items-center justify-between gap-8 border-b border-proto-primary-container">
          <a
            href="#home"
            className="shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-rose-gold rounded-[2px]"
            aria-label="NextGen Salon Home"
          >
            <Image
              src="/images/logo-champagne.png"
              alt="NextGen Salon"
              width={160}
              height={64}
              priority
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              <li>
                <a
                  href="#home"
                  className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold border-b border-proto-rose-gold pb-1 transition-colors duration-state-change"
                >
                  HOME
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush hover:text-proto-rose-gold transition-colors duration-state-change pb-1 border-b border-transparent hover:border-proto-rose-gold"
                >
                  ABOUT
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush hover:text-proto-rose-gold transition-colors duration-state-change pb-1 border-b border-transparent hover:border-proto-rose-gold"
                >
                  SERVICES
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush hover:text-proto-rose-gold transition-colors duration-state-change pb-1 border-b border-transparent hover:border-proto-rose-gold"
                >
                  GALLERY
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="font-proto-eyebrow text-proto-label-md uppercase text-proto-champagne-blush hover:text-proto-rose-gold transition-colors duration-state-change pb-1 border-b border-transparent hover:border-proto-rose-gold"
                >
                  CONTACT
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openBookingModal("Skin Care")}
              className="inline-flex items-center justify-center bg-proto-champagne-blush text-proto-on-champagne-blush px-6 py-3 rounded-[2px] uppercase font-proto-label text-proto-label-lg transition-colors duration-state-change ease-state-change hover:bg-proto-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-champagne-blush whitespace-nowrap cursor-pointer"
            >
              BOOK NOW
            </button>
          </div>
        </header>

        {/* Hero Content */}
        <section className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <div className="flex items-center gap-4">
                <span className="w-8 h-px bg-proto-rose-gold" aria-hidden="true" />
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                  PREMIUM UNISEX SALON · AHMEDABAD
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="font-proto-display text-proto-display-lg-mobile md:text-proto-display-lg text-proto-champagne-blush text-balance">
                  Your Beauty. Your Style. Your Signature.
                </h1>
                <p className="font-proto-headline text-proto-headline-sm text-proto-rose-gold">
                  Look beautiful. Feel extraordinary.
                </p>
              </div>

              <p className="font-proto-body text-proto-body-lg text-proto-champagne-blush max-w-prose text-pretty">
                From stunning hairstyles and flawless makeup to rejuvenating skin care and creative nail art, discover a beauty experience designed around you.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={() => openBookingModal("Skin Care")}
                  className="inline-flex items-center justify-center gap-3 bg-proto-champagne-blush text-proto-on-champagne-blush px-8 py-4 rounded-[2px] uppercase font-proto-label text-proto-label-lg transition-colors duration-state-change ease-state-change hover:bg-proto-rose-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-champagne-blush cursor-pointer"
                >
                  <span>BOOK YOUR APPOINTMENT</span>
                  <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>

              <div className="pt-4 border-t border-proto-primary-container w-full flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                  Skin Care · Hair Styling · Makeup · Nail Art
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="p-3 border border-proto-rose-gold rounded-[2px] bg-proto-primary-container overflow-hidden relative">
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[2px]">
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-opacity duration-surface-enter"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between gap-4">
                  <span className="font-proto-body text-proto-body-sm text-proto-champagne-blush">
                    {activeSlide.caption}
                  </span>
                  <span className="font-proto-body text-proto-label-sm text-proto-rose-gold tabular-nums shrink-0">
                    4.5 ★ · Open Daily
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Studio showcase">
                {HERO_SLIDES.map((slide, idx) => {
                  const selected = idx === heroIndex;
                  return (
                    <button
                      key={slide.tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setHeroIndex(idx)}
                      className={`py-2.5 px-2 rounded-[2px] font-proto-eyebrow text-proto-label-md uppercase transition-colors duration-state-change cursor-pointer ${
                        selected
                          ? "bg-proto-champagne-blush text-proto-on-champagne-blush"
                          : "border border-proto-primary-container text-proto-champagne-blush hover:border-proto-rose-gold"
                      }`}
                    >
                      {slide.tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {/* 2. ABOUT THE SALON (THE NEXTGEN EXPERIENCE) */}
        <section id="about" className="bg-proto-surface text-proto-on-surface py-section border-b border-proto-outline-variant">
          <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  THE NEXTGEN EXPERIENCE
                </span>
                <h2 className="font-proto-headline text-proto-headline-lg-mobile md:text-proto-headline-lg text-proto-mulberry-wine text-balance">
                  More Than a Salon. Your Destination for Beauty.
                </h2>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <p className="font-proto-body text-proto-body-lg text-proto-on-surface-variant max-w-prose text-pretty">
                  At NextGen Salon, we believe beauty is personal. Our unisex salon brings together hair, skin, makeup, and nail art services under one roof.
                </p>
                <p className="font-proto-body text-proto-body-lg text-proto-on-surface-variant max-w-prose text-pretty">
                  Whether you&apos;re preparing for a special occasion, refreshing your everyday look, or simply taking time for yourself, we&apos;re here to make every visit special.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg pt-6 border-t border-proto-outline-variant">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-proto-headline text-proto-headline-sm text-proto-mulberry-wine">
                      Beauty for Everyone
                    </h3>
                    <p className="font-proto-body text-proto-body-sm text-proto-on-surface-variant">
                      Personalised beauty services for both men and women.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-proto-headline text-proto-headline-sm text-proto-mulberry-wine">
                      Your Complete Beauty Destination
                    </h3>
                    <p className="font-proto-body text-proto-body-sm text-proto-on-surface-variant">
                      Everything you need to look and feel your best, all in one place.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES SECTION (EXPLORE OUR SERVICES) */}
        <section id="services" className="bg-proto-champagne-blush text-proto-on-champagne-blush py-section">
          <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  EXPLORE OUR SERVICES
                </span>
                <h2 className="font-proto-headline text-proto-headline-lg-mobile md:text-proto-headline-lg text-proto-mulberry-wine text-balance">
                  Your Beauty, Our Expertise.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="font-proto-body text-proto-body-md text-proto-on-surface-variant text-pretty">
                  Discover services designed to enhance your natural beauty, express your personality, and help you feel confident every day.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
              {SERVICES.map((service) => {
                const isMenuOpen = !!openMenus[service.id];
                return (
                  <article
                    key={service.id}
                    className="bg-proto-surface text-proto-on-surface rounded-[2px] border border-proto-outline-variant hover:border-proto-mulberry-wine transition-colors duration-state-change overflow-hidden flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="relative w-full aspect-[16/10] overflow-hidden">
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-surface-enter hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-8 flex flex-col gap-3">
                        <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                          {service.eyebrow}
                        </span>
                        <h3 className="font-proto-headline text-proto-headline-md text-proto-mulberry-wine">
                          {service.title}
                        </h3>
                        <p className="font-proto-body text-proto-body-md text-proto-on-surface-variant text-pretty">
                          {service.description}
                        </p>

                        {isMenuOpen && (
                          <div className="pt-4 mt-2 border-t border-proto-outline-variant flex flex-col gap-3">
                            {service.menuItems.map((item) => (
                              <div
                                key={item}
                                className="flex items-center justify-between gap-4"
                              >
                                <span className="font-proto-body text-proto-body-sm text-proto-mulberry-wine">
                                  {item}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openBookingModal(service.category)}
                                  className="font-proto-label text-proto-label-sm uppercase text-proto-mulberry-wine underline decoration-proto-rose-gold underline-offset-4 cursor-pointer shrink-0"
                                >
                                  BOOK
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <footer className="px-8 pb-8 pt-4 border-t border-proto-outline-variant flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => openBookingModal(service.category)}
                        className="inline-flex items-center gap-2 font-proto-label text-proto-label-lg uppercase text-proto-mulberry-wine hover:text-proto-primary-container transition-colors duration-state-change cursor-pointer"
                      >
                        <span>{service.ctaLabel}</span>
                        <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleServiceMenu(service.id)}
                        className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant hover:text-proto-mulberry-wine transition-colors duration-state-change cursor-pointer shrink-0"
                      >
                        {isMenuOpen ? "HIDE MENU" : "VIEW MENU"}
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. WHY CHOOSE US (THE NEXTGEN DIFFERENCE) */}
        <section className="bg-proto-surface-warm text-proto-on-surface py-section border-y border-proto-outline-variant">
          <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  THE NEXTGEN DIFFERENCE
                </span>
                <h2 className="font-proto-headline text-proto-headline-lg-mobile md:text-proto-headline-lg text-proto-mulberry-wine text-balance">
                  Beauty That Begins With You.
                </h2>
                <p className="font-proto-body text-proto-body-lg text-proto-on-surface-variant text-pretty">
                  We bring together personalised attention, a welcoming atmosphere, and a complete range of beauty services to make every visit worth looking forward to.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-proto-outline-variant border-y border-proto-outline-variant">
                  {DIFFERENCES.map((item, idx) => {
                    const isOpen = openDiffIndex === idx;
                    return (
                      <div key={item.title} className="py-5">
                        <button
                          type="button"
                          onClick={() => toggleDifference(idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <span
                              className="material-symbols-outlined text-proto-mulberry-wine text-proto-headline-sm shrink-0"
                              aria-hidden="true"
                            >
                              check_circle
                            </span>
                            <span className="font-proto-headline text-proto-headline-sm text-proto-mulberry-wine group-hover:text-proto-primary-container transition-colors">
                              {item.title}
                            </span>
                          </div>
                          <span
                            className={`material-symbols-outlined text-proto-mulberry-wine transition-transform duration-state-change shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </button>
                        {isOpen && (
                          <p className="pt-3 pl-10 font-proto-body text-proto-body-md text-proto-on-surface-variant">
                            {item.detail}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. GALLERY SECTION (THE STYLE EDIT) */}
        <section id="gallery" className="bg-proto-surface text-proto-on-surface py-section">
          <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  THE STYLE EDIT
                </span>
                <h2 className="font-proto-headline text-proto-headline-lg-mobile md:text-proto-headline-lg text-proto-mulberry-wine text-balance">
                  Get Inspired. Discover Your Next Look.
                </h2>
                <p className="font-proto-body text-proto-body-lg text-proto-on-surface-variant max-w-prose text-pretty">
                  Explore beautiful styles, creative transformations, and inspiring beauty looks. Find your inspiration and let us bring your vision to life.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                {GALLERY_FILTERS.map((filter) => {
                  const active = galleryFilter === filter.value;
                  return (
                    <button
                      key={filter.label}
                      type="button"
                      onClick={() => setGalleryFilter(filter.value)}
                      className={`px-4 py-2 rounded-[2px] font-proto-eyebrow text-proto-label-md uppercase transition-colors duration-state-change cursor-pointer ${
                        active
                          ? "bg-proto-mulberry-wine text-proto-champagne-blush"
                          : "border border-proto-outline-variant text-proto-mulberry-wine hover:bg-proto-champagne-blush"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {filteredGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group text-left overflow-hidden rounded-[2px] border border-proto-outline-variant bg-proto-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-mulberry-wine cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-surface-enter group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <span className="font-proto-body text-proto-body-sm text-proto-mulberry-wine">
                      {item.title}
                    </span>
                    <span
                      className="material-symbols-outlined text-proto-body-md text-proto-on-surface-variant"
                      aria-hidden="true"
                    >
                      zoom_in
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. APPOINTMENT & LOCATION SECTION */}
        <section className="bg-proto-champagne-blush text-proto-on-champagne-blush py-section border-t border-proto-outline-variant">
          <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  YOUR BEAUTY APPOINTMENT AWAITS
                </span>
                <h2 className="font-proto-headline text-proto-headline-lg-mobile md:text-proto-headline-lg text-proto-mulberry-wine text-balance">
                  A Little Time for You. A Beautiful Difference.
                </h2>
                <p className="font-proto-body text-proto-body-lg text-proto-on-surface-variant max-w-prose text-pretty">
                  Whether it&apos;s a fresh haircut, glowing skin, occasion makeup, or beautiful nail art, your next beauty experience starts here.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="tel:+918141388388"
                    className="inline-flex items-center justify-center gap-3 bg-proto-mulberry-wine text-proto-on-mulberry-wine px-8 py-4 rounded-[2px] uppercase font-proto-label text-proto-label-lg transition-colors duration-state-change hover:bg-proto-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-mulberry-wine"
                  >
                    <span
                      className="material-symbols-outlined text-proto-body-md text-proto-rose-gold"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <span>CALL NOW: 8141 388 388</span>
                  </a>

                  <a
                    href="https://wa.me/918141388388"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-proto-mulberry-wine text-proto-mulberry-wine bg-proto-surface px-7 py-4 rounded-[2px] uppercase font-proto-label text-proto-label-lg transition-colors duration-state-change hover:bg-proto-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proto-mulberry-wine"
                  >
                    <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
                      chat
                    </span>
                    <span>WHATSAPP</span>
                  </a>
                </div>

                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant pt-2">
                  VISIT NEXTGEN SALON · BODAKDEV, AHMEDABAD
                </span>
              </div>

              {/* Google Maps / Studio Location Card */}
              <div className="lg:col-span-5">
                <div className="bg-proto-surface text-proto-on-surface rounded-[2px] border border-proto-outline-variant p-8 flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                        GOOGLE MAPS · BODAKDEV
                      </span>
                      <h3 className="font-proto-headline text-proto-headline-md text-proto-mulberry-wine">
                        NextGen Salon
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 bg-proto-champagne-blush px-3 py-1.5 rounded-[2px] border border-proto-outline-variant">
                      <span
                        className="material-symbols-outlined text-proto-body-md text-proto-mulberry-wine"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                      <span className="font-proto-body text-proto-body-sm text-proto-mulberry-wine tabular-nums">
                        4.5
                      </span>
                    </div>
                  </div>

                  <p className="font-proto-body text-proto-body-sm text-proto-on-surface-variant">
                    Beauty salon · Open Daily · 10:00 AM – 8:30 PM
                  </p>

                  <p className="font-proto-body text-proto-body-md text-proto-mulberry-wine">
                    No. 54, Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad, Gujarat – 380054.
                  </p>

                  <div className="pt-4 border-t border-proto-outline-variant flex items-center justify-between gap-4">
                    <a
                      href="https://maps.google.com/?q=NextGen+Salon+Bodakdev+Ahmedabad+380054"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-proto-label text-proto-label-lg uppercase text-proto-mulberry-wine hover:text-proto-primary-container transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
                        location_on
                      </span>
                      <span>OPEN IN GOOGLE MAPS</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER / CONTACT (Mulberry Wine) */}
      <footer id="contact" className="bg-proto-mulberry-wine text-proto-on-mulberry-wine py-section pb-28 md:pb-section">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-proto-primary-container">
            <div className="md:col-span-4 flex flex-col items-start gap-4">
              <Image
                src="/images/logo-champagne.png"
                alt="NextGen Salon"
                width={150}
                height={60}
                className="h-11 w-auto object-contain"
              />
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                NEXTGEN SALON
              </span>
              <p className="font-proto-body text-proto-body-sm text-proto-champagne-blush max-w-xs">
                Your destination for beauty, style, and self-care. Premium unisex salon services designed to help everyone look and feel their best.
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                OUR SERVICES
              </span>
              <p className="font-proto-body text-proto-body-sm text-proto-champagne-blush">
                Skin Care
                <br />
                Hair
                <br />
                Makeup
                <br />
                Nail Art
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                VISIT US
              </span>
              <p className="font-proto-body text-proto-body-sm text-proto-champagne-blush">
                No. 54, Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad, Gujarat – 380054.
              </p>
              <p className="font-proto-body text-proto-body-sm text-proto-rose-gold tabular-nums">
                Open Daily · 10:00 AM – 8:30 PM
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-rose-gold">
                GET IN TOUCH
              </span>
              <a
                href="tel:+918141388388"
                className="font-proto-body text-proto-body-md text-proto-champagne-blush hover:text-proto-rose-gold tabular-nums"
              >
                +91 8141 388 388
              </a>
              <a
                href="https://wa.me/918141388388"
                target="_blank"
                rel="noopener noreferrer"
                className="font-proto-body text-proto-body-sm text-proto-rose-gold hover:text-proto-champagne-blush"
              >
                WhatsApp Concierge
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-proto-body text-proto-label-sm text-proto-champagne-blush">
              © 2026 NextGen Salon, Bodakdev, Ahmedabad. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              <a
                href="#home"
                className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold hover:text-proto-champagne-blush transition-colors duration-state-change"
              >
                HOME
              </a>
              <a
                href="#about"
                className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold hover:text-proto-champagne-blush transition-colors duration-state-change"
              >
                ABOUT
              </a>
              <a
                href="#services"
                className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold hover:text-proto-champagne-blush transition-colors duration-state-change"
              >
                SERVICES
              </a>
              <a
                href="#gallery"
                className="font-proto-eyebrow text-proto-label-md uppercase text-proto-rose-gold hover:text-proto-champagne-blush transition-colors duration-state-change"
              >
                GALLERY
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-proto-mulberry-wine border-t border-proto-primary-container px-4 py-3 flex items-center justify-between gap-3">
        <a
          href="tel:+918141388388"
          aria-label="Call NextGen Salon"
          className="inline-flex items-center justify-center border border-proto-rose-gold text-proto-champagne-blush px-4 py-3 rounded-[2px] font-proto-label text-proto-label-lg uppercase"
        >
          <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
            call
          </span>
        </a>
        <button
          type="button"
          onClick={() => openBookingModal("Skin Care")}
          className="flex-1 inline-flex items-center justify-center bg-proto-champagne-blush text-proto-on-champagne-blush px-6 py-3 rounded-[2px] uppercase font-proto-label text-proto-label-lg cursor-pointer"
        >
          BOOK APPOINTMENT
        </button>
      </div>

      {/* BOOKING APPOINTMENT MODAL */}
      {bookingOpen && (
        <div
          id="booking-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-proto-on-surface/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBookingOpen(false);
          }}
        >
          <div className="bg-proto-surface text-proto-on-surface w-full max-w-lg rounded-[2px] border border-proto-outline-variant p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  BODAKDEV · AHMEDABAD
                </span>
                <h3
                  id="booking-modal-title"
                  className="font-proto-headline text-proto-headline-md text-proto-mulberry-wine"
                >
                  Book your appointment
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={() => setBookingOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-proto-outline-variant text-proto-mulberry-wine hover:bg-proto-champagne-blush transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-proto-headline-sm">close</span>
              </button>
            </div>

            {!bookingSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingSubmitted(true);
                }}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-service"
                      className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant"
                    >
                      Service
                    </label>
                    <select
                      id="booking-service"
                      value={bookingService}
                      onChange={(e) => setBookingService(e.target.value as ServiceCategory)}
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface text-proto-on-surface font-proto-body text-proto-body-md px-3 py-2 focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                    >
                      <option value="Skin Care">Skin Care</option>
                      <option value="Hair Styling">Hair Styling</option>
                      <option value="Makeup Artistry">Makeup Artistry</option>
                      <option value="Nail Art">Nail Art</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-stylist"
                      className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant"
                    >
                      Guest Type
                    </label>
                    <select
                      id="booking-stylist"
                      value={bookingGuestType}
                      onChange={(e) => setBookingGuestType(e.target.value)}
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface text-proto-on-surface font-proto-body text-proto-body-md px-3 py-2 focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                    >
                      <option>Women&apos;s Appointment</option>
                      <option>Men&apos;s Appointment</option>
                      <option>Bridal / Occasion</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-date"
                      className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface text-proto-on-surface font-proto-body text-proto-body-md px-3 py-2 focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-time"
                      className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant"
                    >
                      Time
                    </label>
                    <select
                      id="booking-time"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface text-proto-on-surface font-proto-body text-proto-body-md px-3 py-2 focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                    >
                      <option>10:00 AM</option>
                      <option>12:30 PM</option>
                      <option>3:00 PM</option>
                      <option>5:15 PM</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="font-proto-eyebrow text-proto-label-md uppercase text-proto-on-surface-variant"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="w-full rounded-[2px] border border-proto-outline-variant bg-proto-surface text-proto-on-surface font-proto-body text-proto-body-md px-3 py-2 focus:border-proto-mulberry-wine focus:outline-none focus:ring-1 focus:ring-proto-mulberry-wine"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center bg-proto-mulberry-wine text-proto-on-mulberry-wine px-8 py-4 rounded-[2px] uppercase font-proto-label text-proto-label-lg transition-colors duration-state-change hover:bg-proto-primary-container cursor-pointer"
                >
                  CONFIRM REQUEST
                </button>
              </form>
            ) : (
              <div className="flex flex-col gap-4 py-4">
                <p className="font-proto-body text-proto-body-lg text-proto-mulberry-wine">
                  Thank you{bookingName ? `, ${bookingName}` : ""}. Our concierge has received your {bookingService} request and will confirm your studio time shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="self-start font-proto-label text-proto-label-lg uppercase text-proto-mulberry-wine underline underline-offset-4 decoration-proto-rose-gold cursor-pointer"
                >
                  DONE
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          id="lightbox-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-proto-on-surface/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="bg-proto-surface text-proto-on-surface w-full max-w-2xl rounded-[2px] border border-proto-outline-variant overflow-hidden flex flex-col">
            <div className="relative bg-proto-mulberry-wine w-full h-[60vh] max-h-[614px]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lookbook preview"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-proto-surface text-proto-mulberry-wine hover:bg-proto-champagne-blush transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-proto-headline-sm">close</span>
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-proto-eyebrow text-proto-eyebrow uppercase text-proto-on-surface-variant">
                  {lightboxItem.category.toUpperCase()}
                </span>
                <h3
                  id="lightbox-title"
                  className="font-proto-headline text-proto-headline-md text-proto-mulberry-wine"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const category = lightboxItem.category;
                  setLightboxItem(null);
                  openBookingModal(category);
                }}
                className="inline-flex items-center justify-center gap-2 bg-proto-mulberry-wine text-proto-on-mulberry-wine px-6 py-3 rounded-[2px] uppercase font-proto-label text-proto-label-lg hover:bg-proto-primary-container transition-colors cursor-pointer"
              >
                <span>BOOK THIS LOOK</span>
                <span className="material-symbols-outlined text-proto-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
