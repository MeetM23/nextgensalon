import type { Metadata } from "next";
import Image from "next/image";
import CraftIndex from "@/components/site/CraftIndex";
import { BODY, CONTAINER, DISPLAY, Eyebrow, H1, H2, H3, HAIR, Heading, Invitation, LABEL, LEAD, SECTION } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Our Story — A Calm, Modern Studio | NextGen Salon, Bodakdev",
  description:
    "NextGen Salon pairs the calm of a luxury studio with a modern spirit: hair, skin, makeup and nails under one roof in Bodakdev, Ahmedabad.",
};

/* A real sequence: the order a visit happens in */
const APPROACH = [
  { title: "We listen", copy: "Every visit opens with a complimentary consultation. We ask about your hair, your skin, your routine and the occasion before anything begins." },
  { title: "We tailor", copy: "Cuts are mapped to your face shape and natural growth. Colour is painted for soft, seamless regrowth." },
  { title: "We take care", copy: "Ammonia-free colour, bond-building care and botanical serums, chosen to leave hair stronger and skin calm." },
  { title: "We finish", copy: "You leave polished and know how to keep it that way, because the result should last well beyond the day." },
];

const DIFFERENCE = [
  { title: "Tailored to you", copy: "Never a trend imposed on you. Every cut, colour and look starts from your features and the way you live." },
  { title: "Botanical care", copy: "Ammonia-free colour that leaves hair stronger, and facials built on gentle, layered hydration." },
  { title: "For women & men", copy: "Editorial artistry and precise grooming share one calm studio, with a full menu for each." },
  { title: "Never rushed", copy: "One artist, one guest. We design every visit for results that last, not for speed." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero: an opening spread. The sentence runs wide across the top; the founder's
          portrait rises beside it and the introduction sits low on the left. */}
      <section className="bg-brand-surface pt-[148px] lg:pt-[184px] overflow-hidden">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12`}>
          <div className="lg:col-span-8 lg:col-start-1 lg:row-start-1 flex flex-col gap-8">
            <div className="hero-rise"><Eyebrow>Our Story</Eyebrow></div>
            <Heading as="h1" mode="load" lines={["Beauty is personal.", "So is every visit."]} className={`${H1} !text-[clamp(42px,5.5vw,80px)]`} />
          </div>
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end lg:pb-24 flex flex-col gap-8 hero-rise" style={{ animationDelay: "500ms" }}>
            <p className={LEAD}>
              NextGen Salon pairs the calm of a luxury studio with a modern, forward-looking spirit. Hair, skin, makeup
              and nails live together under one roof in Bodakdev, so your whole ritual flows, unhurried, from one expert
              hand to the next.
            </p>
            <span className="draw-x block h-px w-full bg-brand-mulberry-wine/20" aria-hidden="true" />
          </div>
          <figure className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 lg:mt-4">
            <div className="frame-in relative w-full aspect-[4/5] overflow-hidden bg-brand-champagne-blush">
              <div className="settle absolute inset-0">
                <Image src="/images/artist-ananya.jpg" alt="Ananya Desai standing at the marble counter in the studio" fill preload sizes="(max-width: 1024px) 90vw, 500px" className="pan object-cover object-top" />
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="font-brand-headline text-[20px] leading-tight text-brand-mulberry-wine">Ananya Desai</span>
              <span className={`${LABEL} text-brand-on-surface-variant text-right`}>Founder &amp; Creative Director</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Philosophy: one sentence, read slowly */}
      <section className={`bg-brand-surface ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`}>
          <span className={`${LABEL} lg:col-span-2 lg:pt-5 text-brand-on-surface-variant`}>Our philosophy</span>
          <Heading
            as="p"
            lines="We take time to listen before we begin. The result is never a trend imposed on you. It is simply you, at your most polished."
            className={`${DISPLAY} lg:col-span-10 text-[clamp(28px,3.9vw,56px)] leading-[1.22] text-brand-mulberry-wine`}
          />
        </div>
      </section>

      {/* Approach */}
      <section className={`bg-brand-surface ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12`}>
          <div className="lg:col-span-5 lg:sticky lg:top-[108px] lg:self-start flex flex-col gap-10">
            <Heading lines="How we approach beauty and care" className={H2} />
            <div className="unveil relative w-full aspect-[4/3] overflow-hidden bg-brand-champagne-blush">
              <Image src="/images/photo-hair.jpg" alt="Model with long, high-shine brunette layers" fill sizes="(max-width: 1024px) 100vw, 480px" className="pan object-cover object-[50%_22%]" />
            </div>
          </div>
          <ol className={`lg:col-span-6 lg:col-start-7 border-b ${HAIR}`}>
            {APPROACH.map((step, i) => (
              <li key={step.title} className={`reveal grid grid-cols-[56px_1fr] gap-x-4 py-9 lg:py-12 border-t ${HAIR}`}>
                <span className="font-brand-display text-[26px] leading-[1.2] text-brand-wine-80 tabular-nums" aria-hidden="true">{i + 1}</span>
                <div className="flex flex-col gap-3">
                  <h3 className={`${DISPLAY} text-[28px] sm:text-[34px] text-brand-mulberry-wine`}>{step.title}</h3>
                  <p className={BODY}>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Four crafts */}
      <section className={`bg-brand-surface ${SECTION}`}>
        <div className={CONTAINER}>
          <Heading lines="Four crafts, one roof" className={`${H2} mb-12 md:mb-16`} />
          <CraftIndex />
        </div>
      </section>

      {/* Studio atmosphere: the frame opens to the full width of the page as the
          camera pulls back */}
      <section className="bg-brand-surface">
        <div className="scene-open relative w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden bg-brand-champagne-blush">
          <Image src="/images/proto-studio.jpg" alt="The studio floor: arched mirrors, pale stone and wine velvet chairs" fill sizes="100vw" className="dolly object-cover object-[50%_60%]" />
        </div>
        <div className={`${CONTAINER} py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12`}>
          <Heading lines="Room to breathe" className={`${H2} lg:col-span-5`} />
          <p className={`reveal ${LEAD} lg:col-span-6 lg:col-start-7`}>
            Tall arched mirrors, soft light on pale stone, and deep velvet chairs set well apart. The studio is quiet by
            design, so an hour here feels like time returned to you, whether you came for a trim or a wedding morning.
          </p>
        </div>
      </section>

      {/* Difference */}
      <section className={`bg-brand-champagne-blush ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <Heading lines="What makes NextGen different" className={`${H2} lg:col-span-4`} />
          <dl className="lg:col-span-7 lg:col-start-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {DIFFERENCE.map((d) => (
              <div key={d.title} className={`reveal py-8 border-t ${HAIR} flex flex-col gap-3`}>
                <dt className={H3}>{d.title}</dt>
                <dd className={BODY}>{d.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Invitation
        title="Come and see for yourself"
        copy="Browse the full menu for women and men, or meet the artists who will look after you."
        primary={{ href: "/services", label: "Explore Services" }}
        secondary={{ href: "/artists", label: "Meet the Artists" }}
      />
    </>
  );
}
