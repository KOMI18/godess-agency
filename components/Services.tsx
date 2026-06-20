"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    name: "Audit & Stratégie",
    desc: "Mesure précise de votre influence actuelle via l'Indice d'Influence Africaine™. Identification des leviers inexploités. Feuille de route sur mesure.",
    detail: "Entretien stratégique · Analyse de présence · Rapport personnalisé",
  },
  {
    num: "02",
    name: "Construction d'Image",
    desc: "Identité visuelle, narrative de marque, positionnement éditorial. Chaque élément pensé pour transformer la perception en autorité.",
    detail: "Identité · Copywriting · Ligne éditoriale",
  },
  {
    num: "03",
    name: "Amplification & Influence",
    desc: "Déploiement stratégique sur les médias qui comptent. Relations presse. Prises de parole. Votre voix, au bon endroit, au bon moment.",
    detail: "LinkedIn · Presse · Conférences · Podcasts",
  },
];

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

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="px-8 md:px-12 lg:px-16 py-28 lg:py-36"
    >
      {/* ── Section header ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-20 items-end">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-5"
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[0.65rem] font-medium tracking-[0.25em] uppercase text-[#C9A84C]">
              Ce que nous faisons
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant font-light text-[2.6rem] md:text-[3.2rem] leading-[1.1] text-white"
          >
            Trois piliers.
            <br />
            <em className="italic text-[#C9A84C]">Une seule obsession.</em>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.85rem] font-light leading-[1.9] text-white/40 lg:self-end"
        >
          Chez Goddess Agency, nous sculptons une présence rare — sobre,
          précise, enracinée dans l'Afrique — puis nous la convertissons en
          décisions, en accès, en pouvoir.
        </motion.p>
      </div>

      {/* ── Cards ── */}
      <div className="border border-white/[0.06] grid grid-cols-1 md:grid-cols-3">
        {services.map((service, i) => (
          <motion.div
            key={service.num}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.2 + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={`
              relative p-8 lg:p-10
              border-b md:border-b-0 md:border-r border-white/[0.06]
              last:border-0
              overflow-hidden
              transition-colors duration-300
              ${hovered === i ? "bg-[#111]" : "bg-transparent"}
            `}
          >
            {/* Top gold line on hover */}
            <div
              className="absolute top-0 left-0 h-[2px] bg-[#C9A84C] transition-all duration-500"
              style={{ width: hovered === i ? "100%" : "0%" }}
            />

            {/* Number */}
            <div className="font-cormorant text-[3.5rem] font-light leading-none mb-8 transition-colors duration-300"
              style={{ color: hovered === i ? "rgba(201,168,76,0.25)" : "rgba(201,168,76,0.10)" }}
            >
              {service.num}
            </div>

            {/* Name */}
            <div className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-white mb-4">
              {service.name}
            </div>

            {/* Description */}
            <p className="text-[0.8rem] font-light leading-[1.85] text-white/40 mb-6">
              {service.desc}
            </p>

            {/* Detail tags — appear on hover */}
            <div
              className="transition-all duration-300 overflow-hidden"
              style={{
                maxHeight: hovered === i ? "40px" : "0px",
                opacity: hovered === i ? 1 : 0,
              }}
            >
              <p className="text-[0.65rem] tracking-[0.1em] text-[#C9A84C]/60">
                {service.detail}
              </p>
            </div>

            {/* Arrow */}
            <div
              className="absolute bottom-8 right-8 text-[#C9A84C] text-lg transition-all duration-300"
              style={{
                opacity: hovered === i ? 1 : 0,
                transform: hovered === i ? "translateX(0)" : "translateX(-8px)",
              }}
            >
              →
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Bottom note ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.7 }}
        className="mt-10 flex items-center gap-6"
      >
        <div className="w-12 h-px bg-white/10" />
        <p className="text-[0.65rem] font-light tracking-[0.12em] uppercase text-white/20">
          Chaque accompagnement est unique · Places limitées par trimestre
        </p>
      </motion.div>
    </section>
  );
}