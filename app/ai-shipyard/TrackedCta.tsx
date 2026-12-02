"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { getUtm } from "./utm";

type Props = {
  ctaId: string;
  location: string;
  /** In-page target. Booking buttons go to the request form at #book. */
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

export default function TrackedCta({
  ctaId,
  location,
  href = "#book",
  variant = "primary",
  className = "",
  children,
}: Props) {
  // Capture landing UTM params into sessionStorage as soon as the page loads.
  useEffect(() => {
    getUtm();
  }, []);

  function handleClick() {
    sendGAEvent("event", "cta_click", {
      cta_id: ctaId,
      cta_location: location,
      page: "ai-shipyard",
      ...getUtm(),
    });
  }

  return (
    <a href={href} data-cta={ctaId} onClick={handleClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}
