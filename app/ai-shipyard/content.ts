// Campaign settings for the Arvillium AI Shipyard landing page.

// [booking link] Replace with the real scheduling URL (e.g. Calendly / HubSpot).
// While it is still a placeholder, booking buttons scroll to the on-page form instead.
export const BOOKING_URL = "[booking link]";

export const HAS_BOOKING_URL = /^https?:\/\//.test(BOOKING_URL);

// Proof Sprint section goes live in campaign Week 4.
// Turn on by setting NEXT_PUBLIC_SHOW_PROOF_SPRINT=true in the hosting env and redeploying.
export const SHOW_PROOF_SPRINT = process.env.NEXT_PUBLIC_SHOW_PROOF_SPRINT === "true";

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
