"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const results = [
  {
    num: "+200",
    label: "Décideurs\naccompagnés",
    suffix: "",
  },
  {
    num: "14",
    label: "Pays africains\ncouverts",
    suffix: "",
  },
  {
    num: "×4",
    label: "Visibilité moyenne\naprès 3 mois",
    suffix: "",
  },
  {
    num: "92",
    label: "Clients ayant\natteint leurs objectifs",
    suffix: "%",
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

// Animated counter hook
function useCounter(target: number, inView: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

function ResultItem({
  num, label, suffix, index, inView,
}: {
  num: string; label: string; suffix: string; index: number; inView: boolean;
}) {
  // Extract numeric value for counter (if applicable)
  const isNumeric = /^\d+$/.test(num);
  const numericVal = isNumeric ? parseInt(num) : 0;
  const count = useCounter(numericVal, inView);
  const [hovered, setHovered] = useState(false);

  const displayNum = isNumeric
    ? `${count}${suffix}`
    : `${num}${suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.2 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative px-8 py-12 text-center
        border-r border-white/[0.06] last:border-r-0
        transition-colors duration-300
        ${hovered ? "bg-[#111]" : "bg-transparent"}
      `}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 h-[1px] bg-[#C9A84C] transition-all duration-500"
        style={{ width: hovered ? "100%" : "0%" }}
      />

      {/* Number */}
      <div
        className="font-cormorant font-light leading-none mb-4 transition-colors duration-300"
        style={{
          fontSize: "clamp(2.5rem, 4vw, 3.8rem)",
          color: hovered ? "#C9A84C" : "rgba(201,168,76,0.7)",
        }}
      >
        {displayNum}
      </div>

      {/* Label */}
      <div className="text-[0.65rem] font-medium tracking-[0.15em] uppercase text-white/30 leading-[1.7] whitespace-pre-line">
        {label}
      </div>
    </motion.div>
  );
}

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative px-8 md:px-12 lg:px-16 py-28 lg:py-36 bg-[#0e0e0e] overflow-hidden"
    >
      {/* Background watermark */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    font-cormorant font-semibold text-white pointer-events-none select-none
                    whitespace-nowrap"
        style={{ fontSize: "11rem", opacity: 0.018, letterSpacing: "0.1em" }}
      >
        RÉSULTATS
      </div>

      {/* ── Section header ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-20 items-end relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-5"
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[0.65rem] font-medium tracking-[0.25em] uppercase text-[#C9A84C]">
              Impact mesurable
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant font-light text-[2.6rem] md:text-[3.2rem] leading-[1.1] text-white"
          >
            Des résultats.
            <br />
            <em className="italic text-[#C9A84C]">Pas des promesses.</em>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.85rem] font-light leading-[1.9] text-white/40 lg:self-end"
        >
          L'Indice d'Influence Africaine™ permet de mesurer, piloter et
          amplifier votre autorité avec des métriques concrètes — pas des
          impressions.
        </motion.p>
      </div>

      {/* ── Metrics grid ── */}
      <div className="relative z-10 border border-white/[0.06] grid grid-cols-2 lg:grid-cols-4">
        {results.map((r, i) => (
          <ResultItem
            key={r.num}
            num={r.num}
            label={r.label}
            suffix={r.suffix}
            index={i}
            inView={inView}
          />
        ))}
      </div>

      {/* ── Bottom note ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 mt-10 flex items-center gap-6"
      >
        <div className="w-12 h-px bg-white/10" />
        <p className="text-[0.65rem] font-light tracking-[0.12em] uppercase text-white/20">
          Données issues de nos accompagnements 2021 – 2025
        </p>
      </motion.div>
    </section>
  );
}