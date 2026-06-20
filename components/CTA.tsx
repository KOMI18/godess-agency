"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

function useInView(ref: React.RefObject<Element>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: connect to your API / email service
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative px-8 md:px-12 lg:px-16 py-28 lg:py-40 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#C9A84C]/10" />
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#C9A84C]/10" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-4 mb-8"
        >
    
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-light text-[3rem] md:text-[4rem] lg:text-[5rem] leading-[1.05] text-white mb-8"
        >
          L'histoire
          <br />
          commence{" "}
          <em className="italic text-[#C9A84C]">ici.</em>
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.85rem] font-light leading-[1.9] text-white/35 mb-12 max-w-lg mx-auto"
        >
          Goddess Agency ne travaille qu'avec un nombre limité de clients par
          trimestre. Chaque accompagnement est unique, chaque résultat est
          mesurable.
        </motion.p>

        {/* Form or success */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-14 h-14 border border-[#C9A84C]/30 flex items-center justify-center">
              <span className="text-[#C9A84C] text-xl">✓</span>
            </div>
            <p className="text-[0.85rem] font-light text-white/50">
              Candidature reçue — nous vous répondrons sous 48h.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch gap-0 max-w-md mx-auto border border-white/[0.08]"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
              className="
                flex-1 px-5 py-4
                bg-transparent
                text-[0.8rem] font-light text-white
                placeholder:text-white/20
                border-r border-white/[0.08]
                focus:outline-none focus:bg-white/[0.02]
                transition-colors duration-200
              "
            />
            <button
              type="submit"
              className="
                px-6 py-4
                text-[0.65rem] font-semibold tracking-[0.15em] uppercase
                bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#080808]
                transition-colors duration-200
                whitespace-nowrap
              "
            >
              Candidater
            </button>
          </motion.form>
        )}

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 text-[0.6rem] font-light tracking-[0.1em] uppercase text-white/15"
        >
          Places limitées · Réponse sous 48h · Aucun engagement
        </motion.p>
      </div>
    </section>
  );
}