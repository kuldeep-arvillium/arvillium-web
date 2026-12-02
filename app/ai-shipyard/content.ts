// Campaign settings for the Arvillium AI Shipyard landing page.

// Proof Sprint section goes live in campaign Week 4 (details due in Week 3).
// Turn on by setting NEXT_PUBLIC_SHOW_PROOF_SPRINT=true in the hosting env and redeploying.
export const SHOW_PROOF_SPRINT = process.env.NEXT_PUBLIC_SHOW_PROOF_SPRINT === "true";

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
