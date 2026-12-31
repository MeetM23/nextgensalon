"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useId, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { BrandWhatsapp, Check, HAIRLINE, X } from "@/components/icons";
import { ARTISTS, CLOSES_AT, OPENS_AT, type ArtistId } from "./data";
import { FieldError, ReadyPanel, focusFirstError, openWhatsApp, validateName, validatePhone } from "./enquiry";
import { MENU_GROUPS, TREATMENTS, type Gender } from "./treatments";
import { BODY, BTN_WINE, FIELD, FIELD_LABEL, LABEL } from "./ui";

/* ---------- Dates and times (Ahmedabad) ---------- */
const formatTime = (min: number) => {
  const h = Math.floor(min / 60);
  return `${h % 12 || 12}:${String(min % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const TIMES = Array.from({ length: (CLOSES_AT - OPENS_AT) / 30 }, (_, i) => OPENS_AT + i * 30);
const DAYPARTS = [
  { label: "Morning", times: TIMES.filter((t) => t < 720) },
  { label: "Afternoon", times: TIMES.filter((t) => t >= 720 && t < 1020) },
  { label: "Evening", times: TIMES.filter((t) => t >= 1020) },
];
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const noSubscription = () => () => {};
/** "2026-01-31" to "Saturday, 31 January 2026", with no time zone drift */
const formatDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? "" : new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
};

type ArtistChoice = ArtistId | "any";
const CARD = "relative border transition-colors duration-300 cursor-pointer has-focus-visible:outline has-focus-visible:outline-1 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand-mulberry-wine";
const cardState = (on: boolean) => (on ? "border-brand-mulberry-wine bg-brand-champagne-blush" : "border-brand-mulberry-wine/20 hover:border-brand-mulberry-wine/60");

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-brand-mulberry-wine/15 pt-8 pb-12">
      <legend className="float-left w-full mb-6 grid grid-cols-[32px_1fr] items-baseline">
        <span className="font-brand-display text-[20px] text-brand-wine-80 tabular-nums" aria-hidden="true">{n}</span>
        <span className="font-brand-headline text-[26px] sm:text-[30px] leading-[1.2] text-brand-mulberry-wine">{title}</span>
        {hint && <span className={`${BODY} col-start-2 pt-2 text-[15px]`}>{hint}</span>}
      </legend>
      <div className="clear-both sm:pl-8">{children}</div>
    </fieldset>
  );
}

/** Links from other pages can preselect an artist and a treatment. */
export function BookingFromUrl() {
  const params = useSearchParams();
  const artist = params.get("artist");
  const treatment = params.get("treatment");
  return (
    <BookingForm
      key={params.toString()}
      initialArtist={ARTISTS.some((a) => a.id === artist) ? (artist as ArtistId) : "any"}
      initialTreatment={TREATMENTS.some((t) => t.id === treatment) ? treatment! : undefined}
    />
  );
}

export function BookingForm({ initialArtist = "any", initialTreatment }: { initialArtist?: ArtistChoice; initialTreatment?: string }) {
  const id = useId();
  const [gender, setGender] = useState<Gender>(TREATMENTS.find((t) => t.id === initialTreatment)?.gender ?? (initialArtist === "rohan" ? "Men" : "Women"));
  const [category, setCategory] = useState(TREATMENTS.find((t) => t.id === initialTreatment)?.category ?? "");
  const [chosen, setChosen] = useState<string[]>(initialTreatment ? [initialTreatment] : []);
  const [unsure, setUnsure] = useState(false);
  const [artist, setArtist] = useState<ArtistChoice>(initialArtist);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const minDate = useSyncExternalStore(noSubscription, today, () => "");

  const treatments = TREATMENTS.filter((t) => chosen.includes(t.id));
  const artistName = ARTISTS.find((a) => a.id === artist)?.name ?? "Any available artist";

  const validate = () => ({
    service: chosen.length || unsure ? "" : "Choose at least one treatment, or let us advise you.",
    date: !date || !formatDate(date) ? "Choose a preferred date." : date < today() ? "Choose today or a later date." : "",
    time: time ? "" : "Choose a preferred time.",
    name: validateName(name),
    phone: validatePhone(phone),
  });
  /* Errors appear on the first attempt, then clear as each field is fixed */
  const errors = tried ? validate() : { service: "", date: "", time: "", name: "", phone: "" };

  const serviceLines = unsure ? ["Not sure yet, please advise"] : treatments.map((t) => t.name);
  const message = [
    "Hello NextGen Salon, I'd like to request an appointment.",
    `For: ${gender}`,
    ...(serviceLines.length === 1 ? [`Service: ${serviceLines[0]}`] : ["Services:", ...serviceLines.map((s) => `• ${s}`)]),
    `Artist: ${artistName}`,
    date && `Preferred date: ${formatDate(date)}`,
    time && `Preferred time: ${formatTime(Number(time))}`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    note.trim() && `Notes: ${note.trim()}`,
  ].filter(Boolean).join("\n");

  const switchGender = (g: Gender) => {
    if (g === gender) return;
    setGender(g);
    setCategory("");
    setChosen([]);
  };
  const toggle = (tid: string) => {
    setUnsure(false);
    setChosen((list) => (list.includes(tid) ? list.filter((x) => x !== tid) : [...list, tid]));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(validate()).some(Boolean)) return focusFirstError(e.currentTarget);
    setSent(true);
    openWhatsApp(message);
  };

  if (sent) {
    return (
      <div className="py-6 md:py-10">
        <ReadyPanel title={`Your request is ready, ${name.trim().split(/\s+/)[0]}`} message={message} onEdit={() => setSent(false)} />
      </div>
    );
  }

  const ofGender = TREATMENTS.filter((t) => t.gender === gender);
  const groups = MENU_GROUPS[gender];
  const group = groups.find((g) => g.categories.includes(category)) ?? groups[0];
  const shown = group.categories.includes(category) ? category : group.categories[0];
  const menu = ofGender.filter((t) => t.category === shown);
  const described = (key: keyof typeof errors) => (errors[key] ? `${id}-${key}-e` : undefined);
  const summary = [
    { k: "For", v: gender },
    { k: "Artist", v: artistName },
    { k: "Date", v: date ? formatDate(date) : "" },
    { k: "Time", v: time ? formatTime(Number(time)) : "" },
  ];

  return (
    <form noValidate onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-4">
      <div className="lg:col-span-8 min-w-0">
        <Step n={1} title="What would you like done?" hint="Choose as many as you like. Every visit starts with a complimentary consultation.">
          <div className="inline-flex p-1 border border-brand-mulberry-wine/25">
            {(["Women", "Men"] as Gender[]).map((g) => (
              <label key={g} className={`relative px-7 py-3 ${LABEL} transition-colors duration-300 cursor-pointer has-focus-visible:outline has-focus-visible:outline-1 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand-mulberry-wine ${g === gender ? "bg-brand-mulberry-wine text-brand-champagne-blush" : "text-brand-mulberry-wine hover:bg-brand-champagne-blush"}`}>
                <input type="radio" name={`${id}-gender`} checked={g === gender} onChange={() => switchGender(g)} className="sr-only" />
                {g}
              </label>
            ))}
          </div>

          <div key={gender} className="fade-swap mt-8 flex flex-col gap-6">
            <div role="group" aria-label="Treatment category" className="flex flex-wrap gap-2">
              {groups.map((g) => {
                const picked = treatments.filter((t) => g.categories.includes(t.category)).length;
                return (
                  <button
                    key={g.label}
                    type="button"
                    aria-pressed={g === group}
                    onClick={() => setCategory(g.categories[0])}
                    className={`px-4 py-2.5 border font-brand-body text-[14px] transition-colors duration-300 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-brand-mulberry-wine ${g === group ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush" : "border-brand-mulberry-wine/25 text-brand-mulberry-wine hover:border-brand-mulberry-wine"}`}
                  >
                    {g.label}{picked > 0 && ` (${picked})`}
                  </button>
                );
              })}
            </div>
            {group.categories.length > 1 && (
              <div role="group" aria-label={`${group.label} categories`} className="flex flex-wrap gap-x-6 gap-y-1">
                {group.categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={c === shown}
                    onClick={() => setCategory(c)}
                    className={`py-2.5 border-b font-brand-body text-[15px] transition-colors duration-300 cursor-pointer ${c === shown ? "border-brand-mulberry-wine text-brand-mulberry-wine" : "border-transparent text-brand-on-surface-variant hover:text-brand-mulberry-wine"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {menu.map((t, i) => {
                const on = chosen.includes(t.id);
                return (
                  <label key={t.id} className={`${CARD} ${cardState(on)} flex items-center justify-between gap-4 px-5 py-4 ${i === 0 && menu.length % 2 ? "sm:col-span-2" : ""}`}>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(t.id)}
                      aria-invalid={i === 0 ? !!errors.service : undefined}
                      aria-describedby={i === 0 ? described("service") : undefined}
                      className="sr-only"
                    />
                    <span className="flex flex-col gap-1">
                      <span className="font-brand-headline text-[18px] leading-[1.25] text-brand-mulberry-wine">{t.name}</span>
                      {t.detail && <span className="font-brand-body text-[13px] text-brand-on-surface-variant">{t.detail}</span>}
                    </span>
                    <span className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-300 ${on ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush" : "border-brand-mulberry-wine/60 text-transparent"}`}>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.8} autoAnimated={false} play={on} aria-hidden="true" />
                    </span>
                  </label>
                );
              })}
            </div>
            <label className="relative self-start inline-flex items-center gap-4 py-2 cursor-pointer font-brand-body text-[16px] text-brand-mulberry-wine has-focus-visible:outline has-focus-visible:outline-1 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand-mulberry-wine">
              <input type="checkbox" checked={unsure} onChange={() => { setUnsure((u) => !u); setChosen([]); }} className="sr-only" />
              <span className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-300 ${unsure ? "bg-brand-mulberry-wine border-brand-mulberry-wine text-brand-champagne-blush" : "border-brand-mulberry-wine/60 text-transparent"}`}>
                <Check className="w-3.5 h-3.5" strokeWidth={1.8} autoAnimated={false} play={unsure} aria-hidden="true" />
              </span>
              I&rsquo;m not sure yet, help me choose
            </label>
          </div>
          <FieldError id={`${id}-service-e`}>{errors.service}</FieldError>
        </Step>

        <Step n={2} title="Who would you like to see?">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            {[...ARTISTS, null].map((a) => {
              const value: ArtistChoice = a?.id ?? "any";
              const on = artist === value;
              return (
                <label key={value} className={`${CARD} ${cardState(on)} flex flex-col`}>
                  <input type="radio" name={`${id}-artist`} checked={on} onChange={() => setArtist(value)} className="sr-only" />
                  <span className="relative block aspect-[5/4] xl:aspect-square overflow-hidden bg-brand-champagne-blush">
                    {a ? (
                      <Image src={a.image} alt="" fill sizes="(max-width: 640px) 50vw, 260px" style={{ objectPosition: a.position }} className="object-cover" />
                    ) : (
                      <Image src="/images/monogram-wine.png" alt="" fill sizes="120px" className="object-contain p-[28%]" />
                    )}
                  </span>
                  <span className="flex flex-col gap-1 px-4 py-4">
                    <span className="font-brand-headline text-[18px] leading-[1.2] text-brand-mulberry-wine">{a?.name ?? "Any artist"}</span>
                    <span className="font-brand-body text-[13px] leading-[1.45] text-brand-on-surface-variant">{a?.specialty ?? "We'll match you to the right one"}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </Step>

        <Step n={3} title="When suits you?" hint="Open daily, 10:00 AM – 8:30 PM. We will confirm the exact time with you.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            <div className="min-w-0">
              <label htmlFor={`${id}-date`} className={FIELD_LABEL}>Preferred date</label>
              <input id={`${id}-date`} type="date" required min={minDate || undefined} value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={!!errors.date} aria-describedby={described("date")} className={`${FIELD} min-w-0 min-h-[50px] appearance-none`} />
              <FieldError id={`${id}-date-e`}>{errors.date}</FieldError>
            </div>
            <div className="min-w-0">
              <label htmlFor={`${id}-time`} className={FIELD_LABEL}>Preferred time</label>
              <select id={`${id}-time`} required value={time} onChange={(e) => setTime(e.target.value)} aria-invalid={!!errors.time} aria-describedby={described("time")} className={`${FIELD} field-select min-h-[50px] cursor-pointer`}>
                <option value="">Choose a time</option>
                {DAYPARTS.map((d) => (
                  <optgroup key={d.label} label={d.label}>
                    {d.times.map((t) => <option key={t} value={t}>{formatTime(t)}</option>)}
                  </optgroup>
                ))}
              </select>
              <FieldError id={`${id}-time-e`}>{errors.time}</FieldError>
            </div>
          </div>
        </Step>

        <Step n={4} title="How do we reach you?">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            <div>
              <label htmlFor={`${id}-name`} className={FIELD_LABEL}>Name</label>
              <input id={`${id}-name`} autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={described("name")} className={FIELD} />
              <FieldError id={`${id}-name-e`}>{errors.name}</FieldError>
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={FIELD_LABEL}>Phone</label>
              <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" aria-invalid={!!errors.phone} aria-describedby={described("phone")} className={FIELD} />
              <FieldError id={`${id}-phone-e`}>{errors.phone}</FieldError>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-note`} className={FIELD_LABEL}>Anything we should know? (optional)</label>
              <textarea id={`${id}-note`} rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Your hair length, the area or finish you want, allergies, a wedding date" className={`${FIELD} resize-none`} />
            </div>
          </div>
        </Step>
      </div>

      {/* The request so far, as the concierge would read it back */}
      <aside aria-label="Your request" className="lg:col-span-4 lg:sticky lg:top-[92px] self-start bg-brand-champagne-blush px-6 py-8 sm:px-8">
        <h2 className="font-brand-headline text-[26px] leading-tight text-brand-mulberry-wine">Your request</h2>
        {treatments.length > 0 ? (
          <ul className="mt-5 border-t border-brand-mulberry-wine/20">
            {treatments.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 py-2.5 border-b border-brand-mulberry-wine/20">
                <span className="font-brand-body text-[15px] leading-[1.5] text-brand-mulberry-wine">{t.name}</span>
                <button type="button" onClick={() => toggle(t.id)} aria-label={`Remove ${t.name}`} className="shrink-0 p-2.5 -mr-2.5 text-brand-mulberry-wine cursor-pointer">
                  <X className="w-4 h-4" strokeWidth={HAIRLINE} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={`${BODY} mt-4 text-[15px]`}>{unsure ? "We'll help you choose your treatments." : "Your chosen treatments will appear here."}</p>
        )}
        <dl className="mt-6 flex flex-col gap-3">
          {summary.filter((s) => s.v).map((s) => (
            <div key={s.k} className="grid grid-cols-[84px_1fr] items-baseline gap-3">
              <dt className={`${LABEL} max-lg:text-[11px] lg:text-[10px] text-brand-on-surface-variant`}>{s.k}</dt>
              <dd className="font-brand-body text-[15px] leading-[1.5] text-brand-mulberry-wine">{s.v}</dd>
            </div>
          ))}
        </dl>
        <button type="submit" className={`${BTN_WINE} mt-8 w-full px-4 py-[18px]`}>
          <BrandWhatsapp className="w-4 h-4" strokeWidth={1.3} aria-hidden="true" />
          Send on WhatsApp
        </button>
        <p className={`${BODY} mt-4 text-[14px] leading-[1.6]`}>
          Opens WhatsApp with your request written out. It is a request, not a confirmed booking, until we reply.
        </p>
      </aside>
    </form>
  );
}
