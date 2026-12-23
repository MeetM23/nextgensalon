"use client";

import { useSyncExternalStore } from "react";
import { CLOSES_AT, OPENS_AT } from "./data";

/* Minutes after midnight in Ahmedabad, wherever the visitor is */
const minutesNow = () => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date()).split(":").map(Number);
  return h * 60 + m;
};
const subscribe = (notify: () => void) => {
  const t = window.setInterval(notify, 30_000);
  return () => window.clearInterval(t);
};
const status = () => {
  const now = minutesNow();
  if (now >= OPENS_AT && now < CLOSES_AT) return "Open now, until 8:30 PM";
  return now < OPENS_AT ? "Closed now, opens at 10:00 AM" : "Closed now, opens tomorrow at 10:00 AM";
};

/** Empty in the prerendered HTML, filled in on the visitor's device. */
export default function OpenNow({ className }: { className?: string }) {
  const text = useSyncExternalStore(subscribe, status, () => "");
  return <span className={className}>{text || "\u00A0"}</span>;
}
