import type { Metadata } from "next";
import Image from "next/image";
import { BrandWhatsapp, MapPin, Phone } from "@/components/icons";
import EnquiryForm from "@/components/site/EnquiryForm";
import OpenNow from "@/components/site/OpenNow";
import { ADDRESS_LINES, DIRECTIONS_HREF, MAP_EMBED_SRC, PHONE_DISPLAY, PHONE_HREF, whatsapp } from "@/components/site/data";
import { BODY, BTN_GHOST, BTN_WINE, CONTAINER, DISPLAY, Eyebrow, H1, H2, H3, HAIR, Heading, Invitation, LABEL, SECTION } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Visit Us — Judges Bunglow Road, Bodakdev | NextGen Salon, Ahmedabad",
  description:
    "Find NextGen Salon at No. 54, Spring Field, Judges Bunglow Road, Bodakdev, Ahmedabad 380054. Open daily, 10:00 AM to 8:30 PM. Call +91 8141 388 388.",
};

const WHATSAPP_VISIT = whatsapp("Hello NextGen Salon, I'd like to plan a visit to the studio.");

const EXPECT = [
  { title: "Before you come", copy: "Message or call to ask for a time. We confirm every appointment personally." },
  { title: "When you arrive", copy: "You sit down with your artist for a complimentary consultation, so the plan is clear before anything begins." },
  { title: "During your visit", copy: "One artist stays with you throughout. Ask us how long to allow when you book; colour and bridal take the longest." },
  { title: "Coming for a wedding", copy: "Tell us your dates and events early. We offer makeup, upstyles and draping in the studio, outdoor and outstation." },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero: the room you are coming to, with the address set as the headline's partner */}
      <section className="bg-brand-surface pt-[108px] grid grid-cols-1 lg:grid-cols-2">
        <div className="order-2 lg:order-1 px-6 md:px-12 lg:pl-[max(48px,calc((100vw-1280px)/2+48px))] lg:pr-16 py-14 lg:py-20 flex flex-col justify-center gap-10">
          <div className="flex flex-col gap-8">
            <div className="hero-rise"><Eyebrow>Visit the Studio</Eyebrow></div>
            <Heading as="h1" mode="load" lines={["Here is where", "to find us."]} className={`${H1} !text-[clamp(31px,10vw,38px)] sm:!text-[clamp(38px,4.2vw,62px)]`} />
          </div>
          <div className={`hero-rise grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-8 border-t ${HAIR}`} style={{ animationDelay: "500ms" }}>
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-brand-on-surface-variant`}>Address</span>
              <address className="not-italic font-brand-body text-[17px] leading-[1.6] text-brand-on-surface">
                {ADDRESS_LINES.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-brand-on-surface-variant`}>Hours</span>
              <p className="font-brand-body text-[17px] leading-[1.6] text-brand-on-surface">
                Open daily, 10:00 AM – 8:30 PM
                <OpenNow className="block text-brand-mulberry-wine" />
              </p>
            </div>
          </div>
          <div className="hero-rise flex flex-wrap gap-4" style={{ animationDelay: "620ms" }}>
            <a href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer" className={`${BTN_WINE} px-8 py-4`}>
              <MapPin className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
              Get Directions
            </a>
            <a href={PHONE_HREF} className={`${BTN_GHOST} px-8 py-4 tabular-nums`}>
              <Phone className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <div className="frame-in order-1 lg:order-2 relative aspect-[4/3] lg:aspect-auto lg:min-h-[min(760px,calc(100svh-108px))] overflow-hidden bg-brand-champagne-blush">
          <div className="settle absolute inset-0">
            <Image src="/images/proto-studio.jpg" alt="Inside the studio: arched mirrors, pale stone and wine velvet chairs" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="pan object-cover" />
          </div>
        </div>
      </section>

      {/* Map, with the two quickest ways to reach us */}
      <section className={`bg-brand-surface ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-4 flex flex-col justify-center">
            <Heading lines="Find us, or ask first" className={`${H2} mb-6`} />
            <p className={`reveal ${BODY} mb-10`}>We are near Akash Tower. If you are not sure of the turning, give us a call.</p>
            <div className={`reveal border-b ${HAIR}`}>
              {[
                { href: PHONE_HREF, label: "Call", value: PHONE_DISPLAY, icon: <Phone className="w-5 h-5" strokeWidth={1.2} aria-hidden="true" /> },
                { href: WHATSAPP_VISIT, label: "WhatsApp", value: "Send us a message", icon: <BrandWhatsapp className="w-5 h-5" strokeWidth={1.2} aria-hidden="true" />, external: true },
              ].map((c) => (
                <a key={c.label} href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group flex items-center gap-5 py-5 border-t ${HAIR} text-brand-mulberry-wine`}>
                  <span className="w-12 h-12 shrink-0 rounded-full border border-brand-mulberry-wine/25 flex items-center justify-center transition-colors duration-500 group-hover:bg-brand-mulberry-wine group-hover:border-brand-mulberry-wine group-hover:text-brand-champagne-blush">{c.icon}</span>
                  <span className="flex flex-col gap-1.5">
                    <span className={`${LABEL} text-brand-on-surface-variant`}>{c.label}</span>
                    <span className={`${DISPLAY} text-[24px] tabular-nums`}>{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="unveil lg:col-span-7 lg:col-start-6 relative aspect-square sm:aspect-[16/11] overflow-hidden bg-brand-champagne-blush">
            <iframe src={MAP_EMBED_SRC} title="Map showing NextGen Salon on Judges Bunglow Road, Bodakdev" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="map-tone absolute inset-0 w-full h-full border-0" />
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className={`bg-brand-champagne-blush ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
          <div className="lg:col-span-5 unveil relative w-full max-w-[460px] mx-auto lg:mx-0 aspect-[4/5] overflow-hidden bg-brand-champagne-blush">
            <Image src="/images/artist-ananya.jpg" alt="Ananya Desai at the marble counter beside a velvet styling chair" fill sizes="(max-width: 1024px) 90vw, 460px" className="pan object-cover object-[50%_30%]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Heading lines="What to expect" className={H2} />
            <dl className={`mt-10 border-b ${HAIR}`}>
              {EXPECT.map((e) => (
                <div key={e.title} className={`reveal grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-x-8 gap-y-2 py-7 border-t ${HAIR}`}>
                  <dt className={H3}>{e.title}</dt>
                  <dd className={BODY}>{e.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className={`scroll-mt-[68px] bg-brand-surface ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Heading lines="Ask us anything" className={H2} />
            <p className={`reveal ${BODY}`}>Bridal packages, treatments, availability: leave a note and we will reply on WhatsApp or by phone.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><EnquiryForm /></div>
        </div>
      </section>

      <Invitation
        title="Already know what you want?"
        copy="Choose your treatments, artist and preferred time, and send your request in one message."
        primary={{ href: "/book", label: "Book a Visit" }}
        secondary={{ href: "/services", label: "Explore Services" }}
      />
    </>
  );
}
