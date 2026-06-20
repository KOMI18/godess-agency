"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Insights", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50
          flex items-center justify-between
          px-8 md:px-12 h-16
          border-b border-white/[0.06]
          transition-all duration-500
          ${scrolled
            ? "bg-[#080808]/95 backdrop-blur-md"
            : "bg-transparent"
          }
        `}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-cormorant text-sm font-light tracking-[0.3em] uppercase text-white select-none"
        >
          Goddess{" "}
          <span className="text-[#C9A84C]">Agency</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="
                text-[0.65rem] font-medium tracking-[0.15em] uppercase
                text-white/40 hover:text-[#C9A84C]
                transition-colors duration-200
                cursor-none
              "
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNav("#contact")}
            className="
              hidden md:block
              text-[0.65rem] font-semibold tracking-[0.15em] uppercase
              text-[#080808] bg-[#C9A84C] hover:bg-[#E8D5A3]
              px-5 py-2.5
              transition-colors duration-200
              cursor-none
            "
          >
            Candidater
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white/60 hover:text-white transition-colors"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`
          fixed inset-0 z-40 bg-[#080808]
          flex flex-col justify-center items-center gap-8
          transition-all duration-500
          md:hidden
          ${menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }
        `}
      >
        {/* Logo inside mobile menu */}
        <div className="absolute top-0 left-0 right-0 h-16 flex items-center px-8 border-b border-white/[0.06]">
          <span className="font-cormorant text-sm font-light tracking-[0.3em] uppercase text-white">
            Goddess <span className="text-[#C9A84C]">Agency</span>
          </span>
        </div>

        {navLinks.map((link, i) => (
          <button
            key={link.label}
            onClick={() => handleNav(link.href)}
            style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
            className={`
              font-cormorant text-3xl font-light italic
              text-white/60 hover:text-[#C9A84C]
              transition-all duration-300
              ${menuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
              }
            `}
          >
            {link.label}
          </button>
        ))}

        <button
          onClick={() => handleNav("#contact")}
          style={{ transitionDelay: menuOpen ? `${navLinks.length * 60}ms` : "0ms" }}
          className={`
            text-[0.7rem] font-semibold tracking-[0.15em] uppercase
            text-[#080808] bg-[#C9A84C]
            px-8 py-3 mt-4
            transition-all duration-300
            ${menuOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
            }
          `}
        >
          Candidater
        </button>
      </div>
    </>
  );
}