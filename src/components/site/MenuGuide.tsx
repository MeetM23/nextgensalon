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
          <Heading lines="Make it a regular ritual" className={H2} />
          <p className={`reveal ${BODY}`}>
            Three ways to plan ahead for the services you come back for. Ask us which one suits you.
          </p>
          <dl className={`reveal border-b ${HAIR}`}>
            {[
              { title: "Yearly membership", copy: "Two memberships, NextGen Signature and NextGen Classic, each with member benefits across our services for a year." },
              { title: "Series packages", copy: `One treatment, planned as a series of ${SERIES.slice(0, -1).join(", ")} or ${SERIES.at(-1)} visits.` },
              { title: "Prepaid salon credit", copy: "Credit to spend across our services, valid for 4, 6, 12 or 24 months." },
            ].map((m) => (
              <div key={m.title} className={`py-5 border-t ${HAIR} flex flex-col gap-1.5`}>
                <dt className={H3}>{m.title}</dt>
                <dd className={BODY}>{m.copy}</dd>
              </div>
            ))}
          </dl>
          <a
            href={whatsapp("Hello, I would like to enquire about memberships and packages at NextGen Salon.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal ${BTN_WINE} self-start px-8 py-4`}
          >
            <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
            Enquire now
          </a>
          <p className="reveal font-brand-body text-[14px] leading-[1.6] text-brand-on-surface-variant">
            One offer or benefit per visit, unless management specifies otherwise. Services depend on staff, product and
            appointment availability.
          </p>
        </div>
      </div>
    </section>
  );
}
