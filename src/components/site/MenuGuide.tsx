import { BrandWhatsapp } from "@/components/icons";
import { whatsapp } from "./data";
import { HAIR_LENGTHS, SERIES } from "./treatments";
import { BODY, BTN_WINE, CONTAINER, Eyebrow, H2, H3, HAIR, Heading, SECTION } from "./ui";

/** What the printed menu explains around its lists: hair lengths, membership and packages. */
export default function MenuGuide() {
  return (
    <section id="membership" className={`scroll-mt-[68px] bg-brand-surface border-t ${HAIR} ${SECTION}`}>
      <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12`}>
        <div className="lg:col-span-5 flex flex-col gap-7">
          <Eyebrow>Before You Choose</Eyebrow>
          <Heading lines="Find your hair length" className={H2} />
          <p className={`reveal ${BODY}`}>
            Some hair services depend on length. Your stylist will confirm the right one, and any extra for volume or
            thickness, during your consultation.
          </p>
          <dl className={`reveal border-b ${HAIR}`}>
            {HAIR_LENGTHS.map((l) => (
              <div key={l.title} className={`py-5 border-t ${HAIR} flex flex-col gap-1.5`}>
                <dt className={H3}>{l.title}</dt>
                <dd className={BODY}>{l.copy}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-7">
          <Eyebrow>Membership</Eyebrow>
          <Heading lines="20% off, all year" className={H2} />
          <p className={`reveal ${BODY}`}>
            Make your favourite services a regular ritual. NextGen Signature and NextGen Classic are yearly memberships,
            and members receive 20% off the regular service price.
          </p>
          <div className={`reveal pt-7 border-t ${HAIR} flex flex-col gap-3`}>
            <h3 className={H3}>Series packages</h3>
            <p className={BODY}>Come back for the treatments you love, and we add visits to your series.</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-8">
              {SERIES.map((s) => (
                <li key={s.pay} className={`py-4 border-t ${HAIR} flex flex-col gap-1`}>
                  <span className="font-brand-headline text-[20px] leading-tight text-brand-mulberry-wine">Pay for {s.pay}, get {s.pay + s.add}</span>
                  <span className="font-brand-body text-[14px] text-brand-on-surface-variant">We add {s.add} visits</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`reveal pt-7 border-t ${HAIR} flex flex-col gap-3`}>
            <h3 className={H3}>Prepaid salon credit</h3>
            <p className={BODY}>
              Pay ahead and receive more in services than you put in, with 4 to 24 months to use it.
            </p>
          </div>
          <a
            href={whatsapp("Hello NextGen Salon, I'd like to know more about your memberships and packages.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal ${BTN_WINE} self-start px-8 py-4`}
          >
            <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
            Ask about membership
          </a>
          <p className="reveal font-brand-body text-[14px] leading-[1.6] text-brand-on-surface-variant">
            GST is extra on packages. One offer or benefit per visit, unless management specifies otherwise. Services
            depend on staff, product and appointment availability.
          </p>
        </div>
      </div>
    </section>
  );
}
