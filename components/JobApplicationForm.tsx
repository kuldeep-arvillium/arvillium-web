"use client";
import { useState } from "react";

type Props = {
  jobTitle: string;
  slug: string;
};

type Status = "idle" | "submitting" | "done" | "error";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function JobApplicationForm({ jobTitle, slug }: Props) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!resumeFile) {
      setStatus("error");
      setErrorMessage("Please attach your resume.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const body = new FormData();
    body.append("name", form.name);
    body.append("email", form.email);
    body.append("phone", form.phone);
    body.append("message", form.message);
    body.append("jobTitle", jobTitle);
    body.append("slug", slug);
    body.append("resume", resumeFile);

    try {
      const res = await fetch("/api/job-application", {
        method: "POST",
        body,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("done");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div className="text-center py-8" role="status">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[#1A1A1A] font-semibold mb-1">Application received</p>
        <p className="text-gray-500 text-sm mb-4">We&apos;ll be in touch if there&apos;s a fit.</p>
        <button
          onClick={() => {
            setForm(INITIAL_FORM);
            setResumeFile(null);
            setStatus("idle");
          }}
          className="px-6 py-2.5 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold text-sm transition-colors"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-xs font-medium text-gray-600 mb-1">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E]"
        />
      </div>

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
          placeholder="you@example.com"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E]"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-xs font-medium text-gray-600 mb-1">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Optional"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E]"
        />
      </div>

      <div>
        <label htmlFor="resume" className="block text-xs font-medium text-gray-600 mb-1">
          Resume (PDF or DOC/DOCX, max 5MB) <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="resume"
          name="resume"
          required
          accept="application/pdf,.doc,.docx"
          onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
          className="w-full text-sm text-gray-600 file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-[#F0821E]/10 file:text-[#F0821E] file:text-sm file:font-medium hover:file:bg-[#F0821E]/20"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-gray-600 mb-1">
          Cover Note
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          placeholder="Anything else you'd like us to know? Portfolio/LinkedIn links welcome."
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F0821E]/30 focus:border-[#F0821E] resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-500" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#F0821E] hover:bg-[#D96800] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting…" : "Submit Application"}
      </button>
    </form>
  );
}
