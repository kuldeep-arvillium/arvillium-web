"use client";
import { useState } from "react";

export function HeroAnimation() {
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {!logoFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/a.png"
          alt=""
          onError={() => setLogoFailed(true)}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "10%",
            height: "auto",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      )}
      <svg
        viewBox="0 0 440 440"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>{`
            @keyframes pulse-glow {
              0%, 100% { opacity: 0.15; }
              50% { opacity: 0.42; }
            }
            @keyframes line-fade {
              0%, 100% { stroke-opacity: 0.15; }
              50% { stroke-opacity: 0.5; }
            }
            @keyframes float-up {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }
            @keyframes float-down {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(9px); }
            }
            .n1 { transform-box: fill-box; transform-origin: center; animation: float-up   6s   ease-in-out infinite; }
            .n2 { transform-box: fill-box; transform-origin: center; animation: float-down 7s   ease-in-out infinite 1s; }
            .n3 { transform-box: fill-box; transform-origin: center; animation: float-up   8s   ease-in-out infinite 2s; }
            .n4 { transform-box: fill-box; transform-origin: center; animation: float-down 5.5s ease-in-out infinite 0.5s; }
            .n5 { transform-box: fill-box; transform-origin: center; animation: float-up   9s   ease-in-out infinite 3s; }
            .n6 { transform-box: fill-box; transform-origin: center; animation: float-down 7s   ease-in-out infinite 1.5s; }
            .n7 { transform-box: fill-box; transform-origin: center; animation: float-up   6.5s ease-in-out infinite 2.5s; }
            .n8 { transform-box: fill-box; transform-origin: center; animation: float-down 7.5s ease-in-out infinite 1s; }
          `}</style>
          <radialGradient id="hg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F0821E" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F0821E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background radial glow */}
        <circle cx="220" cy="220" r="110" fill="url(#hg)"
          style={{ animation: "pulse-glow 3s ease-in-out infinite" }} />

        {/* ── Spoke lines: center → each node ── */}
        <line x1="220" y1="220" x2="100" y2="118"
          stroke="#F0821E" strokeWidth="1.5"
          style={{ animation: "line-fade 3s ease-in-out infinite" }} />
        <line x1="220" y1="220" x2="358" y2="98"
          stroke="#FBAE40" strokeWidth="1.5"
          style={{ animation: "line-fade 4s ease-in-out infinite 0.6s" }} />
        <line x1="220" y1="220" x2="362" y2="342"
          stroke="#F0821E" strokeWidth="1.5"
          style={{ animation: "line-fade 3.5s ease-in-out infinite 1.2s" }} />
        <line x1="220" y1="220" x2="88" y2="326"
          stroke="#FBAE40" strokeWidth="1.5"
          style={{ animation: "line-fade 4.5s ease-in-out infinite 1.8s" }} />
        <line x1="220" y1="220" x2="220" y2="78"
          stroke="#F0821E" strokeWidth="1.5"
          style={{ animation: "line-fade 5s ease-in-out infinite 0.8s" }} />
        {/* Data Engineering spoke */}
        <line x1="220" y1="220" x2="222" y2="368"
          stroke="#FBAE40" strokeWidth="1.5"
          style={{ animation: "line-fade 4s ease-in-out infinite 2.5s" }} />
        {/* LLM spoke */}
        <line x1="220" y1="220" x2="68" y2="222"
          stroke="#FBAE40" strokeWidth="1.5"
          style={{ animation: "line-fade 3.8s ease-in-out infinite 2.2s" }} />
        {/* AI spoke */}
        <line x1="220" y1="220" x2="385" y2="218"
          stroke="#F0821E" strokeWidth="1.5"
          style={{ animation: "line-fade 4.2s ease-in-out infinite 1s" }} />

        {/* ── Peripheral cross-links (subtle) ── */}
        <line x1="100" y1="118" x2="358" y2="98"
          stroke="rgba(255,255,255,0.08)" strokeWidth="1"
          style={{ animation: "line-fade 6s ease-in-out infinite 2s" }} />
        <line x1="358" y1="98"  x2="362" y2="342"
          stroke="rgba(255,255,255,0.07)" strokeWidth="1"
          style={{ animation: "line-fade 5s ease-in-out infinite 1.5s" }} />
        <line x1="88"  y1="326" x2="362" y2="342"
          stroke="rgba(255,255,255,0.07)" strokeWidth="1"
          style={{ animation: "line-fade 4s ease-in-out infinite 3s" }} />

        {/* ══ CENTER NODE — Arvillium hub ══ */}
        <circle cx="220" cy="220" r="40" fill="#F0821E" fillOpacity="0.12"
          style={{ animation: "pulse-glow 2.5s ease-in-out infinite" }} />
        <circle cx="220" cy="220" r="24" fill="#1A1A1A" />

        {/* ══ NODE 1 — Banking (top-left) ══ */}
        <g className="n1">
          <circle cx="100" cy="118" r="26" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 3.5s ease-in-out infinite 0.5s" }} />
          <circle cx="100" cy="118" r="17" fill="#FBAE40" />
          {/* Bank icon — fixed roof: both slopes now drawn */}
          <g fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
             transform="translate(92, 111)">
            <polyline points="0,5 8,0 16,5" />
            <line x1="3.5"  y1="5" x2="3.5"  y2="13" />
            <line x1="8"    y1="5" x2="8"    y2="13" />
            <line x1="12.5" y1="5" x2="12.5" y2="13" />
            <line x1="0" y1="13" x2="16" y2="13" />
          </g>
          <text x="100" y="153" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            Banking
          </text>
        </g>

        {/* ══ NODE 2 — Insurance (top-right) ══ */}
        <g className="n2">
          <circle cx="358" cy="98" r="25" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 4s ease-in-out infinite 1s" }} />
          <circle cx="358" cy="98" r="16" fill="#FBAE40" />
          {/* Shield + checkmark */}
          <g fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
             transform="translate(350, 90)">
            <path d="M8 1L1 3.8v4.7C1 12.2 4.2 15 8 16c3.8-1 7-3.8 7-7.5V3.8L8 1z" />
            <polyline points="5,8.5 7,10.5 11,6.5" />
          </g>
          <text x="358" y="132" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            Insurance
          </text>
        </g>

        {/* ══ NODE 3 — Healthcare (bottom-right) ══ */}
        <g className="n3">
          <circle cx="362" cy="342" r="26" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 3s ease-in-out infinite 2s" }} />
          <circle cx="362" cy="342" r="17" fill="#FBAE40" />
          <g fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"
             transform="translate(355, 335)">
            <line x1="7" y1="1.5" x2="7"   y2="12.5" />
            <line x1="1.5" y1="7" x2="12.5" y2="7"   />
          </g>
          <text x="362" y="376" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            Healthcare
          </text>
        </g>

        {/* ══ NODE 4 — Manufacturing (bottom-left) ══ */}
        <g className="n4">
          <circle cx="88" cy="326" r="25" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 4.5s ease-in-out infinite 0.5s" }} />
          <circle cx="88" cy="326" r="16" fill="#FBAE40" />
          <g fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round"
             transform="translate(80, 318)">
            <circle cx="8" cy="8" r="2.8" />
            <line x1="8"  y1="1"  x2="8"  y2="4"  />
            <line x1="8"  y1="12" x2="8"  y2="15" />
            <line x1="1"  y1="8"  x2="4"  y2="8"  />
            <line x1="12" y1="8"  x2="15" y2="8"  />
            <line x1="3.1" y1="3.1"   x2="5.2"  y2="5.2"  />
            <line x1="10.8" y1="10.8" x2="12.9" y2="12.9" />
            <line x1="12.9" y1="3.1"  x2="10.8" y2="5.2"  />
            <line x1="5.2"  y1="10.8" x2="3.1"  y2="12.9" />
          </g>
          <text x="88" y="359" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700" opacity="0.9">
            Manufacturing
          </text>
        </g>

        {/* ══ NODE 5 — Pharma (top-center) ══ */}
        <g className="n5">
          <circle cx="220" cy="78" r="22" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 5s ease-in-out infinite 3s" }} />
          <circle cx="220" cy="78" r="14" fill="#FBAE40" />
          {/* Hexagon molecule */}
          <g fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
             transform="translate(213, 71)">
            <polygon points="7,0.5 13.5,4 13.5,11 7,14.5 0.5,11 0.5,4" />
            <circle cx="7" cy="7.5" r="2" />
          </g>
          <text x="220" y="47" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            Pharma
          </text>
        </g>

        {/* ══ NODE 6 — Data Engineering (bottom-center) ══ */}
        <g className="n8">
          <circle cx="222" cy="368" r="22" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 4s ease-in-out infinite 1s" }} />
          <circle cx="222" cy="368" r="14" fill="#FBAE40" />
          {/* Database / cylinder icon */}
          <g fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
             transform="translate(215, 361)">
            <ellipse cx="7" cy="3"  rx="6" ry="2" />
            <ellipse cx="7" cy="11" rx="6" ry="2" />
            <line x1="1"  y1="3"  x2="1"  y2="11" />
            <line x1="13" y1="3"  x2="13" y2="11" />
            <ellipse cx="7" cy="7" rx="6" ry="2" />
          </g>
          <text x="222" y="400" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            Data Engineering
          </text>
        </g>

        {/* ══ NODE 7 — LLM (left) ══ */}
        <g className="n6">
          <circle cx="68" cy="222" r="22" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 4s ease-in-out infinite 1.5s" }} />
          <circle cx="68" cy="222" r="14" fill="#FBAE40" />
          {/* Stacked text lines — language layers */}
          <g stroke="white" strokeWidth="1.4" strokeLinecap="round"
             transform="translate(62, 217)">
            <line x1="0" y1="0"   x2="12" y2="0"   />
            <line x1="0" y1="3.5" x2="10" y2="3.5" />
            <line x1="0" y1="7"   x2="7"  y2="7"   />
          </g>
          <text x="68" y="253" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            LLM
          </text>
        </g>

        {/* ══ NODE 7 — AI (right) ══ */}
        <g className="n7">
          <circle cx="385" cy="218" r="22" fill="#FBAE40" fillOpacity="0.1"
            style={{ animation: "pulse-glow 3.5s ease-in-out infinite 2s" }} />
          <circle cx="385" cy="218" r="14" fill="#FBAE40" />
          {/* Triangle neural graph */}
          <g transform="translate(379, 212)">
            <g stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none">
              <line x1="6" y1="1.5" x2="1"  y2="10.5" />
              <line x1="6" y1="1.5" x2="11" y2="10.5" />
              <line x1="1" y1="10.5" x2="11" y2="10.5" />
            </g>
            <circle cx="6"  cy="1.5"  r="1.5" fill="white" />
            <circle cx="1"  cy="10.5" r="1.5" fill="white" />
            <circle cx="11" cy="10.5" r="1.5" fill="white" />
          </g>
          <text x="385" y="249" textAnchor="middle"
            fill="#FBAE40" fontSize="10.5" fontFamily="system-ui,sans-serif" fontWeight="700">
            AI
          </text>
        </g>
      </svg>
    </div>
  );
}
