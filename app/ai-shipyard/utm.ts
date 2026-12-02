"use client";

import { UTM_KEYS } from "./content";

const STORAGE_KEY = "arv_ai_shipyard_utm";

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Reads UTM params from the URL (first touch wins for this session) and caches them. */
export function getUtm(): Utm {
  if (typeof window === "undefined") return {};
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Utm;

    const params = new URLSearchParams(window.location.search);
    const utm: Utm = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm[key] = value;
    }
    if (Object.keys(utm).length) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
    return utm;
  } catch {
    return {};
  }
}
