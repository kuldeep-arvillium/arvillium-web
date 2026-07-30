"use client";

import { useState } from "react";

export default function BlogSubscribe() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Blog subscribe:", email);
    setSubscribed(true);
    setEmail("");
  }

  if (subscribed) {
    return (
      <span className="text-[#FBAE40] font-medium text-sm shrink-0">
        You’re on the list!
      </span>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 shrink-0">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#F0821E]/40 focus:border-[#F0821E] text-sm text-gray-900 placeholder:text-gray-400 w-52"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-medium text-sm transition-colors shrink-0"
      >
        Notify Me
      </button>
    </form>
  );
}
