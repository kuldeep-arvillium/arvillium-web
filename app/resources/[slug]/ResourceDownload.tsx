"use client";
import { useState } from "react";

type Props = {
  title: string;
  pdfUrl: string;
};

type Status = "idle" | "submitting" | "done" | "error";

export default function ResourceDownload({ title, pdfUrl }: Props) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    const res = await fetch("/api/gate-download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, resourceTitle: title, pdfUrl }),
    });

    if (!res.ok) {
      setStatus("error");
      return;
    }

    setStatus("done");

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = title + ".pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (status === "done") {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[#1A1A1A] font-semibold mb-1">Your download has started</p>
        <p className="text-gray-500 text-sm mb-4">If it didn&apos;t start automatically, click below.</p>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2.5 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold text-sm transition-colors"
        >
          Download again
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Full Name</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your name"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E]"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Work Email</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@company.com"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E]"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#F0821E] hover:bg-[#D96800] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        {status === "submitting" ? "Processing…" : "Download PDF"}
      </button>
    </form>
  );
}
