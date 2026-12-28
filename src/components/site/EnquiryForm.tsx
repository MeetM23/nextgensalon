"use client";

import { useId, useState, type FormEvent } from "react";
import { BrandWhatsapp } from "@/components/icons";
import { FieldError, ReadyPanel, focusFirstError, openWhatsApp, validateName, validatePhone } from "./enquiry";
import { BODY, BTN_WINE, FIELD, FIELD_LABEL } from "./ui";

const TOPICS = ["Haircuts & Styling", "Hair Colour", "Hair Spa & Smoothing", "Facials & Skin Care", "Threading & Waxing", "Hands, Feet & Nails", "Body Rituals", "Bridal & Occasion Makeup", "Men's Grooming", "Membership & Packages", "Something else"];

export default function EnquiryForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  /* Errors appear on the first attempt, then clear as each field is fixed */
  const errors = tried
    ? { name: validateName(name), phone: validatePhone(phone), note: topic || note.trim() ? "" : "Choose a topic or write a short message." }
    : { name: "", phone: "", note: "" };

  const message = [
    "Hello NextGen Salon, I have an enquiry.",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    topic && `About: ${topic}`,
    note.trim() && `Message: ${note.trim()}`,
  ].filter(Boolean).join("\n");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (validateName(name) || validatePhone(phone) || !(topic || note.trim())) return focusFirstError(e.currentTarget);
    setSent(true);
    openWhatsApp(message);
  };

  if (sent) return <ReadyPanel title="Your enquiry is ready to send" message={message} onEdit={() => setSent(false)} />;

  return (
    <form noValidate onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
      <div>
        <label htmlFor={`${id}-name`} className={FIELD_LABEL}>Name</label>
        <input id={`${id}-name`} autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-e` : undefined} className={FIELD} />
        <FieldError id={`${id}-name-e`}>{errors.name}</FieldError>
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={FIELD_LABEL}>Phone</label>
        <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-e` : undefined} className={FIELD} />
        <FieldError id={`${id}-phone-e`}>{errors.phone}</FieldError>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-topic`} className={FIELD_LABEL}>Interested in</label>
        <select id={`${id}-topic`} value={topic} onChange={(e) => setTopic(e.target.value)} className={`${FIELD} field-select cursor-pointer`}>
          <option value="">Choose a topic</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-note`} className={FIELD_LABEL}>Message</label>
        <textarea id={`${id}-note`} rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Tell us a little about what you have in mind" aria-invalid={!!errors.note} aria-describedby={errors.note ? `${id}-note-e` : undefined} className={`${FIELD} resize-none`} />
        <FieldError id={`${id}-note-e`}>{errors.note}</FieldError>
      </div>
      <div className="sm:col-span-2 flex flex-col items-start gap-4">
        <button type="submit" className={`${BTN_WINE} px-10 py-[18px]`}>
          <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
          Send on WhatsApp
        </button>
        <p className={`${BODY} text-[14px]`}>Opens WhatsApp with your message written out, ready to send.</p>
      </div>
    </form>
  );
}
