"use client";

import { useState } from "react";

type FormState = {
  name: string;
  company: string;
  email: string;
  areaOfInterest: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  company: "",
  email: "",
  areaOfInterest: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } else {
      console.error("Failed response:", await res.text());
      alert("Failed to send message. Please try again.");
    }
  } catch (err) {
    console.error("Error submitting form:", err);
    alert("Something went wrong. Please try again.");
  }
}

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-[#FBAE40]/10 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-8 h-8 text-[#FBAE40]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3">Message Sent!</h2>
        <p className="text-gray-500 mb-8 max-w-sm">
          Thank you for reaching out. We typically respond within 1 business day.
        </p>
        <button
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmitted(false);
          }}
          className="px-6 py-3 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-medium transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Send us a message</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-gray-600 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-gray-900 placeholder:text-gray-400 transition-colors"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-gray-600 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-gray-900 placeholder:text-gray-400 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-xs font-medium text-gray-600 mb-1">
              Company <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="company"
              name="company"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Your company name"
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-gray-900 placeholder:text-gray-400 transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="areaOfInterest" className="block text-xs font-medium text-gray-600 mb-1">
            Area of Interest <span className="text-red-500">*</span>
          </label>
          <select
            id="areaOfInterest"
            name="areaOfInterest"
            required
            value={form.areaOfInterest}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-gray-900 bg-white transition-colors"
          >
            <option value="" disabled>Select an area</option>
            <option value="ai-genai">AI &amp; GenAI</option>
            <option value="data-cloud">Data Engineering &amp; Cloud</option>
            <option value="product-engineering">Product Engineering</option>
            <option value="ip-products">IP Products</option>
            <option value="general">General Enquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-medium text-gray-600 mb-1">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={2}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your challenge or project..."
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-gray-900 placeholder:text-gray-400 transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors text-sm"
        >
          Send Message
        </button>
      </form>
    </>
  );
}
