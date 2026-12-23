"use client";

/*
 * Animated icons (PulsoIcon). Each icon plays its own motion when its closest
 * interactive parent (a, button, label, [data-icon-trigger]) is hovered or
 * focused, so the whole control drives the icon, not just the glyph.
 * Reduced-motion users get the static resting frame (handled by the library).
 */
import { useCallback, useRef } from "react";
import type { IconHandle } from "pulsoicon-react";

export {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BrandWhatsapp,
  Check,
  Clock,
  Expand,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from "pulsoicon-react";
export type { IconHandle };

/** Brand hairline weight, matching the site's fine rules. */
export const HAIRLINE = 1.2;

/**
 * For click-driven icons: hover still plays via the parent, and a press
 * (mouse, keyboard or touch tap) replays the motion from the parent's own
 * click handler — no extra listeners.
 */
export function useIconPress() {
  const ref = useRef<IconHandle>(null);
  const play = useCallback(() => {
    void ref.current?.startAnimation();
  }, []);
  return [ref, play] as const;
}
