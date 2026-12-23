"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { BrandWhatsapp } from "@/components/icons";
import { PHONE_DISPLAY, PHONE_HREF, whatsapp } from "./data";
import { BODY, BTN_WINE, DISPLAY, TEXT_LINK } from "./ui";

/* ===========================================================================
 * Shared parts of the two enquiry forms. The site has no booking backend: a
 * request is written into a WhatsApp message that the guest sends themselves,
 * and nothing here ever claims it was received or confirmed.
 * ========================================================================= */

export function validateName(name: string) {
  return name.trim().length < 2 ? "Enter your name so we know who to reply to." : "";
}

export function validatePhone(phone: string) {
  if (!phone.trim()) return "Enter a phone number we can reach you on.";
  if (/[^\d\s()+.-]/.test(phone)) return "Use digits only, for example +91 98765 43210.";
  const digits = phone.replace(/\D/g, "");
  return digits.length < 10 || digits.length > 15 ? "Enter the full number, at least 10 digits." : "";
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 font-brand-body text-[14px] leading-[1.5] text-brand-mulberry-wine flex gap-2">
      <span aria-hidden="true" className="font-bold">!</span>
      {children}
    </p>
  );
}

/** Move focus to the first field that failed, in document order. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
}

/** Opens WhatsApp from a submit handler. The panel below keeps a plain link in case it was blocked. */
export function openWhatsApp(message: string) {
  window.open(whatsapp(message), "_blank", "noopener,noreferrer");
}

export function ReadyPanel({ title, message, onEdit }: { title: string; message: string; onEdit: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div className="fade-swap flex flex-col items-start gap-6">
      <h2 ref={heading} tabIndex={-1} className={`${DISPLAY} text-[32px] sm:text-[40px] text-brand-mulberry-wine focus:outline-none`}>{title}</h2>
      <p className={`${BODY} max-w-[520px]`}>
        WhatsApp should now be open with your details filled in. Press send there to reach us. Nothing is booked until our
        concierge replies to agree a time.
      </p>
      <p className="w-full max-w-[520px] whitespace-pre-line break-words border-l border-brand-eucalyptus pl-5 py-1 font-brand-body text-[15px] leading-[1.7] text-brand-mulberry-wine">{message}</p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
        <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className={`${BTN_WINE} px-8 py-4`}>
          <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
          Open WhatsApp
        </a>
        <button type="button" onClick={onEdit} className={`${TEXT_LINK} py-2`}><span className="link-line pb-1">Edit details</span></button>
      </div>
      <p className={BODY}>
        Not on WhatsApp? Call <a href={PHONE_HREF} className="font-normal text-brand-mulberry-wine underline underline-offset-4 tabular-nums whitespace-nowrap">{PHONE_DISPLAY}</a>.
      </p>
    </div>
  );
}
