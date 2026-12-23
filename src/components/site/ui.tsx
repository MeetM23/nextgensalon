import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/* ===========================================================================
 * Class recipes and small primitives shared by every page, so the whole site
 * reads as one hand. Plain module (no "use client"): server and client
 * components both import it.
 *
 * Type scale
 *   H1       page heroes only, fluid 44 → 92 (36 → 44 on phones)
 *   H2       section headings, fluid 32 → 54 (28 → 32 on phones)
 *   H3       item titles, 22 → 26
 *   LEAD     one opening paragraph per section, light, 18 → 20
 *   BODY     16 / 1.7
 *   LABEL    short tracked capitals, 12 — used sparingly
 * ========================================================================= */

export const CONTAINER = "max-w-[1280px] mx-auto px-6 md:px-12";
/** Vertical rhythm: one generous step between sections */
export const SECTION = "py-16 sm:py-20 md:py-28 lg:py-36";
export const LABEL = "font-brand-eyebrow text-brand-label-md uppercase";
export const DISPLAY = "font-brand-display font-normal leading-[1.06] tracking-[-0.015em] text-balance";
export const H1 = `${DISPLAY} text-[clamp(36px,10.4vw,44px)] sm:text-[clamp(44px,6.4vw,92px)] text-brand-mulberry-wine`;
export const H2 = `${DISPLAY} leading-[1.1] text-[clamp(28px,8.2vw,32px)] sm:text-[clamp(32px,3.9vw,54px)] text-brand-mulberry-wine`;
export const H3 = "font-brand-headline text-[22px] sm:text-[26px] leading-[1.2] text-brand-mulberry-wine";
export const LEAD = "font-brand-body font-light text-[18px] sm:text-[20px] leading-[1.6] text-brand-on-surface text-pretty";
export const BODY = "font-brand-body text-[16px] leading-[1.7] text-brand-on-surface-variant text-pretty";
/** A fine rule between rows */
export const HAIR = "border-brand-mulberry-wine/15";

const BTN =
  "btn-sweep group inline-flex items-center justify-center gap-3 rounded-[1px] font-brand-label text-brand-label-lg uppercase transition-colors duration-500 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4";
export const BTN_WINE = `${BTN} bg-brand-mulberry-wine text-brand-champagne-blush focus-visible:outline-brand-mulberry-wine`;
export const BTN_GHOST = `${BTN} [--sweep:var(--color-brand-mulberry-wine)] border border-brand-mulberry-wine/35 text-brand-mulberry-wine hover:text-brand-champagne-blush hover:border-brand-mulberry-wine focus-visible:text-brand-champagne-blush focus-visible:outline-brand-mulberry-wine`;
/** On Wine only */
export const BTN_BLUSH = `${BTN} [--sweep:var(--color-brand-eucalyptus)] bg-brand-champagne-blush text-brand-mulberry-wine focus-visible:outline-brand-champagne-blush`;
/** Phones and tablets: an unseen margin that brings a line of text up to a 44px touch target */
export const TAP = "max-lg:relative max-lg:after:absolute max-lg:after:-inset-y-3 max-lg:after:-inset-x-2 max-lg:after:content-['']";
export const TEXT_LINK = `${LABEL} ${TAP} group inline-flex items-center gap-3 text-brand-mulberry-wine cursor-pointer`;

export const FIELD =
  "w-full bg-transparent border-0 border-b border-brand-mulberry-wine/60 rounded-none px-0 py-3 font-brand-body text-base text-brand-mulberry-wine placeholder:text-brand-wine-80 focus:border-brand-mulberry-wine focus:outline-none focus:ring-0 transition-colors duration-300 aria-invalid:border-brand-mulberry-wine aria-invalid:border-b-2";
export const FIELD_LABEL = `${LABEL} block text-brand-on-surface-variant`;

/** A short label above a heading. `tone="light"` is for Wine surfaces. */
export function Eyebrow({ children, center = false, tone = "dark" }: { children: ReactNode; center?: boolean; tone?: "dark" | "light" }) {
  const rule = <span className={"block h-px w-8 bg-brand-eucalyptus"} aria-hidden="true" />;
  return (
    <p className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
      {rule}
      <span className={`font-brand-eyebrow text-brand-eyebrow uppercase whitespace-nowrap ${tone === "light" ? "text-brand-champagne-blush" : "text-brand-on-surface-variant"}`}>{children}</span>
      {center && rule}
    </p>
  );
}

/**
 * A heading whose words rise from behind a mask, one after another.
 * `mode="load"` plays once when the page opens (heroes); `mode="view"` follows
 * the heading up the screen as it is scrolled into view. Each string in `lines`
 * is kept on its own line. Screen readers get the plain sentence.
 */
export function Heading({
  as: Tag = "h2",
  lines,
  className = "",
  mode = "view",
  delay,
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  lines: string | string[];
  className?: string;
  mode?: "load" | "view";
  delay?: number;
  id?: string;
}) {
  const rows = Array.isArray(lines) ? lines : [lines];
  let n = 0;
  return (
    <Tag
      id={id}
      className={`${mode === "load" ? "rise-load" : "rise-view"} ${className}`}
      style={delay === undefined ? undefined : ({ "--rise-delay": `${delay}ms` } as CSSProperties)}
    >
      <span className="sr-only">{rows.join(" ")}</span>
      <span aria-hidden="true">
        {rows.map((row, r) => (
          <span key={r} className={rows.length > 1 ? "block" : undefined}>
            {row.split(" ").map((word, w) => {
              const i = n++;
              return (
                <span key={w}>
                  <span className="rise">
                    <span style={{ "--i": i } as CSSProperties}>{word}</span>
                  </span>{" "}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Closing invitation shared by the inner pages: one line, up to two actions. */
export function Invitation({
  title,
  copy,
  primary,
  secondary,
}: {
  title: string;
  copy: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className={`bg-brand-surface border-t ${HAIR}`}>
      <div className={`${CONTAINER} py-20 md:py-28 flex flex-col items-center text-center gap-7`}>
        <Heading lines={title} className={`${H2} max-w-[760px]`} />
        <p className={`reveal ${BODY} max-w-[520px]`}>{copy}</p>
        <div className="reveal flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4 pt-2 w-full max-w-[340px] sm:w-auto sm:max-w-none">
          <Link href={primary.href} className={`${BTN_WINE} px-9 py-[18px]`}>{primary.label}</Link>
          {secondary && <Link href={secondary.href} className={`${BTN_GHOST} px-9 py-[18px]`}>{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
