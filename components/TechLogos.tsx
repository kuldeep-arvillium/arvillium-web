"use client";
import { useState } from "react";
import type { Tech, TechGroup } from "@/lib/technologies";

function Logo({ tech }: { tech: Tech }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <img
      src={tech.logoUrl}
      alt=""
      title={tech.name}
      className="h-10 w-auto max-w-[110px] object-contain opacity-80 hover:opacity-100 transition-opacity"
      onError={() => setHidden(true)}
    />
  );
}

export function TechLogoStrip({ techs }: { techs: Tech[] }) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-10">
      {techs.map((tech) => (
        <Logo key={tech.name} tech={tech} />
      ))}
    </div>
  );
}
