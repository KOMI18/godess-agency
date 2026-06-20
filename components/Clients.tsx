"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const clients = [
  {
    initial: "A",
    name: "Amina Diallo",
    title: "CEO · Fintech · Dakar",
    quote:
      "En trois mois, Goddess Agency a transformé ma présence LinkedIn en véritable levier de deals. Mon autorité dans le secteur fintech est désormais mesurable.",
    result: "+340% visibilité",
  },
  {
    initial: "K",
    name: "Kofi Mensah",
    title: "Fondateur · Impact · Accra",
    quote:
      "L'approche est chirurgicale. Pas de bruit, juste de la précision. Ils savent exactement quels leviers activer pour vous positionner comme référence.",
    result: "2 médias internationaux",
  },
  {
    initial: "F",
    name: "Fatou Sow",
    title: "DG · Groupe Média · Abidjan",
    quote:
      "Ce qui me frappe c'est la cohérence. Chaque décision éditoriale s'inscrit dans une stratégie globale. Le résultat : une image qui commande le respect.",
    result: "Speaker · 3 conférences",
  },
  {
    initial: "E",
    name: "Emmanuel Tabi",
    title: "Ministre · Secteur Public · Yaoundé",
    quote:
      "Goddess Agency comprend les enjeux de visibilité dans un contexte africain. Leur approche n'imite pas l'Occident — elle l'intègre avec intelligence.",
    result: "Couverture presse nationale",
  },
  {
    initial: "N",
    name: "Nadia Ouédraogo",
    title: "Investisseure · VC · Abidjan",
    quote:
      "Depuis notre collaboration, les opportunités d'investissement me trouvent autant que je les cherche. C'est exactement ce que je voulais.",
    result: "×3 inbound deals",
  },
  {
    initial: "S",
    name: "Stéphane Mbianda",
    title: "Entrepreneur · Tech · Douala",
    quote:
      "Ils ont su extraire mon histoire et la rendre magnétique. Ce n'est pas du marketing — c'est de la sculpture d'identité.",
    result: "Levée de fonds réussie",
  },
];

function useInView(ref: React.RefObject<Element>, threshold = 0.15) {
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

function ClientCard({
  client,
  index,
  inView,
}: {
  client: (typeof clients)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.15 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative p-8 lg:p-10
        border-r border-b border-white/[0.06]
        overflow-hidden
        transition-colors duration-300
        ${hovered ? "bg-[#111]" : "bg-transparent"}
      `}
    >
      {/* Top gold line on hover */}
      <div
        className="absolute top-0 left-0 h-[1px] bg-[#C9A84C] transition-all duration-500"
        style={{ width: hovered ? "100%" : "0%" }}
      />

      {/* Avatar */}
      <div
        className="w-11 h-11 flex items-center justify-center mb-6 border border-white/[0.08] transition-colors duration-300"
        style={{
          background: hovered ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
          color: hovered ? "#C9A84C" : "rgba(201,168,76,0.5)",
        }}
      >
        <span className="font-cormorant text-xl font-light">
          {client.initial}
        </span>
      </div>

      {/* Name & title */}
      <div className="mb-5">
        <div className="text-[0.8rem] font-semibold tracking-[0.05em] text-white mb-1">
          {client.name}
        </div>
        <div
          className="text-[0.65rem] tracking-[0.1em] uppercase transition-colors duration-300"
          style={{ color: hovered ? "#C9A84C" : "rgba(201,168,76,0.5)" }}
        >
          {client.title}
        </div>
      </div>

      {/* Quote */}
      <blockquote className="font-cormorant text-[1rem] font-light italic leading-[1.7] text-white/50 mb-6">
        "{client.quote}"
      </blockquote>

      {/* Result badge */}
      <div
        className="inline-flex items-center gap-2 border px-3 py-1.5 transition-all duration-300"
        style={{
          borderColor: hovered ? "rgba(201,168,76,0.5)" : "rgba(201,168,76,0.15)",
          color: hovered ? "#C9A84C" : "rgba(201,168,76,0.4)",
        }}
      >
        <span className="w-1 h-1 bg-current flex-shrink-0" />
        <span className="text-[0.6rem] font-medium tracking-[0.12em] uppercase">
          {client.result}
        </span>
      </div>
    </motion.div>
  );
}

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      id="clients"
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
              Ils nous font confiance
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant font-light text-[2.6rem] md:text-[3.2rem] leading-[1.1] text-white"
          >
            Des figures qui
            <br />
            <em className="italic text-[#C9A84C]">déplacent les lignes.</em>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.85rem] font-light leading-[1.9] text-white/40 lg:self-end"
        >
          Dirigeants, entrepreneurs, personnalités publiques — ceux qui nous
          confient leur image ont en commun une ambition : laisser une trace.
        </motion.p>
      </div>

      {/* ── Clients grid ── */}
      <div className="border-t border-l border-white/[0.06] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {clients.map((client, i) => (
          <ClientCard
            key={client.name}
            client={client}
            index={i}
            inView={inView}
          />
        ))}
      </div>

      {/* ── Bottom CTA ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-6">
          <div className="w-12 h-px bg-white/10" />
          <p className="text-[0.65rem] font-light tracking-[0.12em] uppercase text-white/20">
            Témoignages vérifiés · Résultats réels
          </p>
        </div>

        <button
          onClick={() =>
            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
          }
          className="
            group flex items-center gap-3
            text-[0.65rem] font-semibold tracking-[0.15em] uppercase
            text-[#C9A84C]/60 hover:text-[#C9A84C]
            transition-colors duration-200
          "
        >
          Rejoindre ces figures
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </button>
      </motion.div>
    </section>
  );
}