"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { BOOKING_URL, HAS_BOOKING_URL } from "./content";
import { getUtm } from "./utm";

type Props = {
  ctaId: string;
  location: string;
  /** "book" opens the booking link with UTM params; otherwise use href. */
  kind?: "book" | "link";
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  children: React.ReactNode;
};

const base =
  "inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-lg font-semibold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBAE40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]";

const variants = {
  primary: "bg-[#F0821E] hover:bg-[#D96800] text-white",
  secondary: "border border-white/30 text-white hover:bg-white/10",
};

function withUtm(url: string) {
  try {
    const u = new URL(url);
    for (const [k, v] of Object.entries(getUtm())) if (v) u.searchParams.set(k, v);
    return u.toString();
  } catch {
    return url;
  }
}

export default function TrackedCta({
  ctaId,
  location,
  kind = "link",
  href = "#book",
  variant = "primary",
  className = "",
  children,
}: Props) {
  const isExternalBooking = kind === "book" && HAS_BOOKING_URL;
  const fallbackHref = kind === "book" ? "#book" : href;
  const target = isExternalBooking ? BOOKING_URL : fallbackHref;

  // Capture landing UTM params into sessionStorage as soon as the page loads.
  useEffect(() => {
    getUtm();
  }, []);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // Attach UTM params at click time so server and client markup stay identical.
    if (isExternalBooking) e.currentTarget.href = withUtm(BOOKING_URL);
    sendGAEvent("event", "cta_click", {
      cta_id: ctaId,
      cta_location: location,
      page: "ai-shipyard",
      ...getUtm(),
    });
  }

  return (
    <a
      href={target}
      data-cta={ctaId}
      onClick={handleClick}
      {...(isExternalBooking ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
      {isExternalBooking && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
