"use client";

import { motion } from "framer-motion";

const links = {
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Clients", href: "#clients" },
    { label: "Insights", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  social: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Twitter / X", href: "https://x.com" },
  ],
  legal: [
    { label: "Mentions légales", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
  ],
};

const handleNav = (href: string) => {
  if (href.startsWith("#")) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.open(href, "_blank", "noopener noreferrer");
  }
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#080808]">

      {/* ── Main footer ── */}
      <div className="px-8 md:px-12 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="font-cormorant text-xl font-light tracking-[0.3em] uppercase text-white mb-4">
            Goddess <span className="text-[#C9A84C]">Agency</span>
          </div>
          <p className="text-[0.8rem] font-light leading-[1.9] text-white/30 max-w-xs mb-6">
            Maison panafricaine de personal branding. Nous façonnons l'image,
            vous construisez l'histoire.
          </p>

          {/* Tagline */}
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#C9A84C]/40" />
            <span className="text-[0.6rem] font-medium tracking-[0.2em] uppercase text-[#C9A84C]/40">
              Image · Pouvoir · Héritage
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <div className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-white/20 mb-5">
            Navigation
          </div>
          <ul className="flex flex-col gap-3">
            {links.navigation.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="text-[0.78rem] font-light text-white/40 hover:text-[#C9A84C] transition-colors duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + Legal */}
        <div>
          <div className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-white/20 mb-5">
            Réseaux
          </div>
          <ul className="flex flex-col gap-3 mb-8">
            {links.social.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="
                    group flex items-center gap-2
                    text-[0.78rem] font-light text-white/40 hover:text-[#C9A84C]
                    transition-colors duration-200
                  "
                >
                  {link.label}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs">
                    ↗
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-white/20 mb-4">
            Légal
          </div>
          <ul className="flex flex-col gap-3">
            {links.legal.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="text-[0.72rem] font-light text-white/25 hover:text-white/50 transition-colors duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="
        px-8 md:px-12 lg:px-16 py-5
        border-t border-white/[0.04]
        flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
      ">
        <p className="text-[0.6rem] font-light tracking-[0.1em] uppercase text-white/15">
          © {new Date().getFullYear()} Goddess Agency · Tous droits réservés
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="
            group flex items-center gap-2
            text-[0.6rem] font-medium tracking-[0.15em] uppercase
            text-white/20 hover:text-[#C9A84C]
            transition-colors duration-200
          "
        >
          Retour en haut
          <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}