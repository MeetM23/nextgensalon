import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryBrowser, GalleryFromUrl } from "@/components/site/GalleryBrowser";
import { LOOKS } from "@/components/site/data";
import { BODY, CONTAINER, DISPLAY, Heading, Invitation, LABEL } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Gallery — Hair, Bridal, Skin, Nails & Grooming | NextGen Salon",
  description:
    "A lookbook of hair, colour, skin, bridal, nail and grooming work, and the studio itself, from NextGen Salon in Bodakdev, Ahmedabad.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero: a title page. One very large word-pair, a count and a line of help,
          then nothing but photographs. */}
      <section className="bg-brand-surface pt-[140px] lg:pt-[168px] pb-10 md:pb-14">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 items-end`}>
          <Heading as="h1" mode="load" lines="The lookbook" className={`${DISPLAY} lg:col-span-8 text-[clamp(56px,11vw,168px)] leading-[0.95] text-brand-mulberry-wine`} />
          <div className="hero-rise lg:col-span-4 lg:pb-4 flex flex-col gap-4" style={{ animationDelay: "450ms" }}>
            <span className={`${LABEL} text-brand-on-surface-variant tabular-nums`}>{LOOKS.length} photographs</span>
            <p className={BODY}>
              See something you like? Open it and message us on WhatsApp. We will adapt it to your hair, skin and occasion.
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={<GalleryBrowser filter="all" />}>
        <GalleryFromUrl />
      </Suspense>

      <Invitation
        title="Found something you love?"
        copy="Tell us which look caught your eye. We will talk through how to make it yours at a complimentary consultation."
        primary={{ href: "/book", label: "Book Your Look" }}
        secondary={{ href: "/services", label: "Explore Services" }}
      />
    </>
  );
}
