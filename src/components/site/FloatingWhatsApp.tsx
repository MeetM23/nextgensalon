"use client";

import { usePathname } from "next/navigation";
import { BrandWhatsapp } from "@/components/icons";
import { whatsapp } from "./data";
import { LABEL } from "./ui";

/** The floating enquiry control: a quiet round mark that opens into its label when
 *  pointed at or focused. Hidden on /book, where the form itself goes out on WhatsApp. */
export default function FloatingWhatsApp({ hidden = false }: { hidden?: boolean }) {
  if (usePathname() === "/book" || hidden) return null;
  return (
    <a
      href={whatsapp("Hello NextGen Salon, I'd like to know more about your treatments.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with NextGen Salon on WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-8 md:right-8 z-30 flex items-center h-14 min-w-14 px-4 rounded-full bg-brand-mulberry-wine text-brand-champagne-blush shadow-[0_12px_32px_-12px_rgba(95,44,46,0.45)] hover:bg-brand-wine-80 transition-colors duration-500"
    >
      <BrandWhatsapp className="w-6 h-6 shrink-0 text-brand-eucalyptus" strokeWidth={1.3} aria-hidden="true" />
      <span className={`${LABEL} grid grid-cols-[0fr] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}>
        <span className="overflow-hidden whitespace-nowrap"><span className="pl-3 pr-1">Enquire</span></span>
      </span>
    </a>
  );
}
