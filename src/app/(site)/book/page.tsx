import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm, BookingFromUrl } from "@/components/site/BookingForm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/site/data";
import { CONTAINER, Eyebrow, H1, HAIR, Heading, LEAD } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Book an Appointment | NextGen Salon, Bodakdev, Ahmedabad",
  description:
    "Request an appointment at NextGen Salon: choose your treatments, artist, date and time, and our concierge will reply personally to confirm.",
};

export default function BookPage() {
  return (
    <>
      {/* Hero: words only. Nothing here competes with the form below. */}
      <section className="bg-brand-surface pt-[148px] lg:pt-[176px]">
        <div className={CONTAINER}>
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 items-end pb-12 md:pb-16 border-b ${HAIR}`}>
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="hero-rise"><Eyebrow>Reservations</Eyebrow></div>
              <Heading as="h1" mode="load" lines="Begin your visit." className={H1} />
            </div>
            <p className={`hero-rise ${LEAD} lg:col-span-5 lg:pb-3`} style={{ animationDelay: "450ms" }}>
              Tell us what you have in mind and when suits you. Our concierge will reply personally to agree your time.
              Prefer to talk? Call{" "}
              <a href={PHONE_HREF} className="font-normal text-brand-mulberry-wine underline underline-offset-4 tabular-nums whitespace-nowrap">{PHONE_DISPLAY}</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-surface pt-10 md:pt-14 pb-20 md:pb-28">
        <div className={CONTAINER}>
          <Suspense fallback={<BookingForm />}>
            <BookingFromUrl />
          </Suspense>
        </div>
      </section>
    </>
  );
}
