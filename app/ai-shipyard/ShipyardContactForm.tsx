"use client";

import { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { getUtm } from "./utm";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full min-h-[44px] px-3 py-2.5 text-base rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/50 focus:border-[#F0821E]";
const label = "block text-sm font-medium text-gray-700 mb-1";

export default function ShipyardContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const utm = getUtm();
    const utmLine = Object.entries(utm)
      .map(([k, v]) => `${k}=${v}`)
      .join(", ");
    const message = [
      String(data.get("message") || "").trim() || "(No message, please get in touch to book a 20-minute call.)",
      "",
      "Source: /ai-shipyard landing page",
      utmLine ? `UTM: ${utmLine}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("sending");
    sendGAEvent("event", "cta_click", { cta_id: "form_submit", cta_location: "final_cta", page: "ai-shipyard", ...utm });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          areaOfInterest: "ai-shipyard",
          message,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      sendGAEvent("event", "generate_lead", { form: "ai_shipyard_contact", page: "ai-shipyard", ...utm });
      formEl.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="text-center py-10">
        <p className="text-xl font-bold text-[#1A1A1A] mb-2">Thank you. We have your details.</p>
        <p className="text-gray-600">Someone from our team will reply within one business day to set up your call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
      <div>
        <label htmlFor="sy-name" className={label}>
          Name <span aria-hidden="true" className="text-red-600">*</span>
        </label>
        <input id="sy-name" name="name" type="text" required autoComplete="name" className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sy-email" className={label}>
            Work email <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input id="sy-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="sy-company" className={label}>
            Company <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input id="sy-company" name="company" type="text" required autoComplete="organization" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="sy-message" className={label}>
          What are you building? <span className="text-gray-500 font-normal">(optional)</span>
        </label>
        <textarea id="sy-message" name="message" rows={3} className={`${field} resize-y`} />
      </div>
      <button
        type="submit"
        data-cta="form_submit"
        disabled={status === "sending"}
        className="w-full min-h-[48px] py-3 bg-[#F0821E] hover:bg-[#D96800] disabled:opacity-60 text-white rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0821E] focus-visible:ring-offset-2"
      >
        {status === "sending" ? "Sending…" : "Ask us to call you"}
      </button>
      <p aria-live="polite" className="text-sm text-red-700 min-h-[1.25rem]">
        {status === "error" && "Something went wrong. Please try again, or email us from the Contact page."}
      </p>
    </form>
  );
}
