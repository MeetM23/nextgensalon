import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HAIRLINE } from "@/components/icons";
import { NAV, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "./data";
import OpenNow from "./OpenNow";
import { BTN_BLUSH, CONTAINER, DISPLAY, LABEL, TAP } from "./ui";

const FOOTER_NAV = [{ href: "/", label: "Home" }, ...NAV, { href: "/book", label: "Book a Visit" }];
const COLUMN_TEXT = "font-brand-body text-[15px] leading-[1.75] text-brand-champagne-blush/85";
const COLUMN_LABEL = `${LABEL} text-brand-eucalyptus`;

/* The one large Wine surface every page ends on: the closing line at full
   size, then the practical details in a quiet four-column grid. */
export default function SiteFooter() {
  return (
    <footer className="bg-brand-mulberry-wine text-brand-champagne-blush">
      <div className={`${CONTAINER} pt-16 sm:pt-20 md:pt-28 pb-24 lg:pb-8`}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <p className={`${DISPLAY} text-[clamp(40px,6.6vw,96px)] max-w-[900px]`}>
            Your chair is waiting.
          </p>
          <Link href="/book" className={`${BTN_BLUSH} self-start lg:self-auto shrink-0 px-9 py-[18px] lg:mb-3`}>
            Book a Visit
            <ArrowRight className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16 md:mt-24 pt-10 border-t border-brand-champagne-blush/20 grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-2 lg:col-span-3">
            <Image src="/images/logo-rosegold.png" alt="NextGen Salon" width={1600} height={1014} sizes="150px" className="h-[84px] w-auto -ml-1" />
          </div>
          <div className="max-[359px]:col-span-2 lg:col-span-3 flex flex-col gap-3">
            <span className={COLUMN_LABEL}>Studio</span>
            <span className={COLUMN_TEXT}>
              No. 54, Spring Field,
              <br />
              Judges Bunglow Rd,
              <br />
              Bodakdev, Ahmedabad 380054
            </span>
          </div>
          <div className="max-[359px]:col-span-2 lg:col-span-2 flex flex-col gap-3">
            <span className={COLUMN_LABEL}>Hours</span>
            <span className={COLUMN_TEXT}>
              Open daily
              <br />
              10:00 AM – 8:30 PM
              <OpenNow className="block text-brand-champagne-blush" />
            </span>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className={COLUMN_LABEL}>Contact</span>
            <span className={COLUMN_TEXT}>
              <a href={PHONE_HREF} className={`link-line pb-0.5 tabular-nums whitespace-nowrap ${TAP}`}>{PHONE_DISPLAY}</a>
              <br />
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`link-line pb-0.5 ${TAP}`}>WhatsApp</a>
            </span>
          </div>
          <nav aria-label="Footer" className="col-span-2 lg:col-span-2 flex flex-col gap-3">
            <span className={COLUMN_LABEL}>Explore</span>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-3 lg:gap-y-1.5">
              {FOOTER_NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${COLUMN_TEXT} link-line pb-0.5 whitespace-nowrap ${TAP}`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 pt-6 border-t border-brand-champagne-blush/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-brand-body text-[13px] text-brand-champagne-blush/70">
          <span>© 2026 NextGen Salon. All rights reserved.</span>
          <span>Bodakdev, Ahmedabad</span>
        </div>
      </div>
    </footer>
  );
}
