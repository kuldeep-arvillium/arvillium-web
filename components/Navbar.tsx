"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "Arvillium AI Shipyard", href: "/ai-shipyard" },
      { label: "AI & Generative AI", href: "/services/ai-genai" },
      { label: "Data Engineering & Cloud", href: "/services/data-cloud" },
      { label: "Product & Platform Engineering", href: "/services/product-platform" },
    ],
  },
  {
    label: "IP & Products",
    href: "/ip",
    dropdown: [
      { label: "ArviMind", href: "/ip/arvimind" },
      { label: "ArviFlow", href: "/ip/arviflow" },
      { label: "Consulting IPs", href: "/ip/consulting" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: [
      { label: "BFSI", href: "/industries/bfsi" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Insights",
    href: "/blog",
    dropdown: [
      { label: "Blog", href: "/blog" },
      { label: "Resources", href: "/resources" },
      { label: "State of Vibe Coding 2026", href: "/research/state-of-vibe-coding-2026" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    dropdown: [
      { label: "About Us", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/logo.jpg" alt="Arvillium" width={260} height={82} className="h-16 w-auto" priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    className={`flex items-center gap-1 px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      pathname.startsWith(link.href) || link.dropdown?.some((d) => pathname.startsWith(d.href))
                        ? "text-[#F0821E]"
                        : "text-gray-600 hover:text-[#1A1A1A]"
                    }`}
                  >
                    {link.label}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            pathname === item.href
                              ? "text-[#F0821E] bg-[#FFF5EC]"
                              : "text-gray-700 hover:bg-[#FFF5EC] hover:text-[#F0821E]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-2 text-base font-medium rounded-md transition-colors ${
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "text-[#F0821E]"
                      : "text-gray-600 hover:text-[#1A1A1A]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex px-4 py-2 bg-[#F0821E] hover:bg-[#D96800] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Contact Us
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#1A1A1A] rounded-md"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                className={`block py-2.5 text-sm font-medium ${
                  pathname.startsWith(link.href) ? "text-[#F0821E]" : "text-gray-700"
                }`}
              >
                {link.label}
              </Link>
              {link.dropdown && (
                <div className="pl-4 space-y-1 mb-2">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-1.5 text-sm text-gray-500 hover:text-[#F0821E]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-gray-100">
            <Link
              href="/contact"
              className="block w-full text-center py-2.5 bg-[#F0821E] text-white text-sm font-semibold rounded-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
