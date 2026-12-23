import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BrandWhatsapp } from "@/components/icons";
import { ARTISTS, artistById, whatsapp, type Artist, type ArtistId } from "@/components/site/data";
import { BODY, BTN_WINE, CONTAINER, DISPLAY, Eyebrow, H1, H2, HAIR, Heading, Invitation, LABEL, LEAD, SECTION, TEXT_LINK } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Our Artists — Hair, Grooming & Bridal | NextGen Salon, Bodakdev",
  description:
    "Meet Ananya Desai, Rohan Mehta and Meera Kapoor: the artists behind hair, men's grooming, bridal and beauty at NextGen Salon, Ahmedabad.",
};

/* "What are you coming in for?" matched to the artists' published specialties */
const EXPERTISE: Array<{ need: string; artist: ArtistId; treatment?: string }> = [
  { need: "An architectural cut", artist: "ananya", treatment: "w-cut" },
  { need: "Balayage", artist: "ananya", treatment: "w-balayage" },
  { need: "Colour correction", artist: "ananya" },
  { need: "A tailored cut for men", artist: "rohan", treatment: "m-cut" },
  { need: "Beard sculpting", artist: "rohan", treatment: "m-beard" },
  { need: "A scalp ritual", artist: "rohan", treatment: "m-scalp" },
  { need: "Bridal makeup and a trial", artist: "meera", treatment: "w-bridal" },
  { need: "HD occasion makeup", artist: "meera", treatment: "w-party" },
  { need: "Skin prep before an event", artist: "meera" },
];

function ArtistActions({ artist, center = false }: { artist: Artist; center?: boolean }) {
  return (
    <div className={`reveal flex flex-wrap items-center gap-x-8 gap-y-5 pt-2 ${center ? "justify-center" : ""}`}>
      <Link href={`/book?artist=${artist.id}`} className={`${BTN_WINE} px-8 py-4`}>Book with {artist.first}</Link>
      <a
        href={whatsapp(`Hello NextGen Salon, I'd like to ask about a visit with ${artist.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${TEXT_LINK} py-2`}
      >
        <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
        <span className="link-line pb-1">Ask on WhatsApp</span>
      </a>
    </div>
  );
}

const ananya = artistById("ananya");
const rohan = artistById("rohan");
const meera = artistById("meera");
const NAME = `${DISPLAY} text-[clamp(40px,5.2vw,76px)] text-brand-mulberry-wine`;
const ROLE = `${LABEL} text-brand-on-surface-variant leading-[1.7]`;
/* the opening row hangs at three heights, like prints on a studio wall */
const WALL = [
  { artist: ananya, step: "" },
  { artist: rohan, step: "sm:mt-16 lg:mt-28" },
  { artist: meera, step: "sm:mt-6 lg:mt-12" },
];

export default function ArtistsPage() {
  return (
    <>
      {/* Hero: three editorial portraits, each one a way in. Pointing at one quietens the others. */}
      <section className="bg-brand-surface pt-[148px] lg:pt-[184px] pb-20 md:pb-28">
        <div className={CONTAINER}>
          <div className="flex flex-col gap-8 max-w-[1000px]">
            <div className="hero-rise"><Eyebrow>The Atelier</Eyebrow></div>
            <Heading as="h1" mode="load" lines="Artists who listen before they lift a shear." className={H1} />
          </div>
          <ul className="group/wall mt-12 lg:mt-20 flex sm:grid sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-10 items-start overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 scroll-px-6">
            {WALL.map(({ artist: a, step }, i) => (
              <li key={a.id} className={`${step} shrink-0 w-[68%] sm:w-auto snap-start transition-opacity duration-700 lg:group-hover/wall:opacity-50 lg:hover:!opacity-100`}>
                <a href={`#${a.id}`} className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-brand-mulberry-wine">
                  <span className="frame-in relative block w-full aspect-[3/4] overflow-hidden bg-brand-champagne-blush" style={{ "--frame-delay": `${200 + i * 140}ms` } as CSSProperties}>
                    <span className="settle absolute inset-0">
                      <Image src={a.image} alt={`${a.name}, ${a.role}`} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(max-width: 640px) 68vw, 400px" style={{ objectPosition: a.position }} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
                    </span>
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-3 text-brand-mulberry-wine">
                    <span className="flex flex-col gap-1.5">
                      <span className="font-brand-display text-[26px] sm:text-[28px] lg:text-[34px] leading-[1.1]">{a.name}</span>
                      <span className="font-brand-body text-[15px] leading-[1.5] text-brand-on-surface-variant">{a.role}</span>
                    </span>
                    <ArrowDown className="w-4 h-4 mt-2 shrink-0" strokeWidth={1.2} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team introduction */}
      <section className={`bg-brand-surface border-t ${HAIR} ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`}>
          <Heading lines="One artist, one guest, from hello to finish" className={`${H2} lg:col-span-6`} />
          <p className={`reveal ${LEAD} lg:col-span-5 lg:col-start-8`}>
            Every visit begins with feeling understood. Three artists lead the studio, each with a craft of their own:
            cut and colour, men&rsquo;s grooming, and bridal and beauty. Choose the one who suits what you have in mind,
            or let our concierge match you.
          </p>
        </div>
      </section>

      {/* Ananya: full-height portrait, bled to the page edge */}
      <section id="ananya" className="scroll-mt-[68px] bg-brand-surface grid grid-cols-1 lg:grid-cols-2">
        <div className="unveil relative aspect-[4/5] lg:aspect-auto lg:min-h-[820px] overflow-hidden bg-brand-champagne-blush">
          <Image src={ananya.image} alt="Ananya Desai in the studio" fill sizes="(max-width: 1024px) 100vw, 50vw" className="pan object-cover object-[50%_15%]" />
        </div>
        <div className="px-6 md:px-12 lg:px-16 xl:px-24 py-16 lg:py-24 flex flex-col justify-center gap-8">
          <div className="flex flex-col gap-5">
            <p className={ROLE}>{ananya.role}</p>
            <Heading lines={ananya.name} className={NAME} />
          </div>
          <p className={`reveal ${LEAD} max-w-[500px]`}>
            Ananya founded NextGen Salon and sets its creative direction. The focus is structure and light: cuts shaped to
            your bone structure and natural fall, and hand-painted colour that grows out softly.
          </p>
          <ul className={`reveal max-w-[500px] border-b ${HAIR}`}>
            {["Architectural cuts", "Balayage & dimensional colour", "Colour correction"].map((s) => (
              <li key={s} className={`py-4 border-t ${HAIR} font-brand-headline text-[21px] leading-tight text-brand-mulberry-wine`}>{s}</li>
            ))}
          </ul>
          <ArtistActions artist={ananya} />
        </div>
      </section>

      {/* Rohan: a wide stage; the portrait stands on the section's lower edge */}
      <section id="rohan" className="scroll-mt-[68px] bg-brand-champagne-blush pt-20 lg:pt-32">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-5 lg:pb-28 flex flex-col gap-8 lg:justify-center">
            <div className="flex flex-col gap-5">
              <p className={ROLE}>{rohan.role}</p>
              <Heading lines={rohan.name} className={NAME} />
            </div>
            <p className={`reveal ${LEAD}`}>
              Rohan leads men&rsquo;s grooming and texture. Each cut starts with your face, your hair&rsquo;s texture and how much
              time you want to spend on it in the morning, and ends with a styling lesson so it works at home too.
            </p>
            <p className={`reveal ${DISPLAY} text-[24px] sm:text-[30px] leading-[1.3] text-brand-mulberry-wine`}>
              Tailored cuts, beard sculpting and scalp rituals.
            </p>
            <ArtistActions artist={rohan} />
          </div>
          <div className="unveil lg:col-span-7 relative aspect-[4/3] -mx-6 md:mx-0 overflow-hidden self-end bg-brand-champagne-blush">
            <Image src={rohan.image} alt="Rohan Mehta" fill sizes="(max-width: 1024px) 100vw, 700px" className="pan object-cover" />
          </div>
        </div>
      </section>

      {/* Meera: a centred, symmetrical portrait, like a bridal sitting */}
      <section id="meera" className={`scroll-mt-[68px] bg-brand-surface ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,420px)_1fr] gap-10 lg:gap-16 items-center`}>
          <div className="order-2 lg:order-1 flex flex-col gap-5 text-center lg:text-right">
            <p className={ROLE}>{meera.role}</p>
            <Heading lines={meera.name.split(" ")} className={NAME} />
          </div>
          <div className="unveil order-1 lg:order-2 relative w-full max-w-[420px] mx-auto aspect-[4/5] rounded-t-full overflow-hidden bg-brand-champagne-blush">
            <Image src={meera.image} alt="Meera Kapoor" fill sizes="420px" className="pan object-cover" />
          </div>
          <div className="reveal order-3 flex flex-col gap-5 text-center lg:text-left">
            <p className={LEAD}>
              Meera looks after brides, families and big evenings. It begins with a private trial and careful skin prep, so the
              makeup on the day looks like skin.
            </p>
            <p className={BODY}>
              Specialties are bridal trials, skin-true HD makeup and sculptural updos.
            </p>
          </div>
        </div>
        <div className="mt-12 lg:mt-14"><ArtistActions artist={meera} center /></div>
      </section>

      {/* Expertise: from the guest's need to the right chair */}
      <section className={`bg-brand-surface border-t ${HAIR} ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12`}>
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Heading lines="What are you coming in for?" className={H2} />
            <p className={BODY}>
              Pick what you have in mind and we will start your request with the right artist. For facials, nails and anything
              else, our concierge will match you.
            </p>
          </div>
          <ul className={`lg:col-span-7 lg:col-start-6 border-b ${HAIR}`}>
            {EXPERTISE.map((e) => {
              const a = ARTISTS.find((x) => x.id === e.artist)!;
              return (
                <li key={e.need} className={`border-t ${HAIR}`}>
                  <Link
                    href={`/book?artist=${a.id}${e.treatment ? `&treatment=${e.treatment}` : ""}`}
                    className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 text-brand-mulberry-wine"
                  >
                    <span className="font-brand-headline text-[20px] sm:text-[25px] leading-tight">
                      <span className="link-line pb-0.5">{e.need}</span>
                    </span>
                    <span className="inline-flex items-center gap-3 font-brand-body text-[15px] text-brand-on-surface-variant">
                      <span className="relative w-9 h-9 rounded-full overflow-hidden bg-brand-champagne-blush" aria-hidden="true">
                        <Image src={a.image} alt="" fill sizes="80px" style={{ objectPosition: a.position }} className="object-cover" />
                      </span>
                      <span className="w-[58px]">{a.first}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.2} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Invitation
        title="Ready when you are"
        copy="Tell us what you would like and when. Our concierge will reply personally to agree a time."
        primary={{ href: "/book", label: "Book an Appointment" }}
        secondary={{ href: "/gallery", label: "See the Gallery" }}
      />
    </>
  );
}
