"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const dimensions = [
  { label: "Visibilité", value: 82 },
  { label: "Autorité", value: 74 },
  { label: "Cohérence", value: 91 },
  { label: "Réseau", value: 68 },
  { label: "Narration", value: 85 },
];

const globalScore = 78;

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

function useCounter(target: number, inView: boolean, duration = 1600) {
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

function Bar({
  label,
  value,
  index,
  inView,
}: {
  label: string;
  value: number;
  index: number;
  inView: boolean;
}) {
  const count = useCounter(value, inView, 1400 + index * 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.3 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="grid items-center gap-4"
      style={{ gridTemplateColumns: "100px 1fr 36px" }}
    >
      <span className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-white/30">
        {label}
      </span>

      <div className="h-px bg-white/[0.06] relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-[#C9A84C] transition-all duration-[1.4s] ease-out"
          style={{ width: inView ? `${value}%` : "0%" }}
        />
      </div>

      <span className="text-[0.7rem] font-light text-[#C9A84C] font-cormorant text-right">
        {count}
      </span>
    </motion.div>
  );
}

export default function InfluenceIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);
  const scoreCount = useCounter(globalScore, inView, 1800);

  return (
    <section
      ref={sectionRef}
      id="index"
      className="px-8 md:px-12 lg:px-16 py-28 lg:py-36"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* ── LEFT: Content ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-5"
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[0.65rem] font-medium tracking-[0.25em] uppercase text-[#C9A84C]">
              Indice d'Influence Africaine™
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant font-light text-[2.6rem] md:text-[3.2rem] leading-[1.1] text-white mb-6"
          >
            Mesurez votre
            <br />
            <em className="italic text-[#C9A84C]">influence réelle.</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[0.85rem] font-light leading-[1.9] text-white/40 mb-10"
          >
            Notre outil propriétaire analyse cinq dimensions de votre présence
            pour produire un score d'influence actionnable. Pas une vanity
            metric — une boussole stratégique.
          </motion.p>

          {/* Bars */}
          <div className="flex flex-col gap-5 mb-10">
            {dimensions.map((d, i) => (
              <Bar
                key={d.label}
                label={d.label}
                value={d.value}
                index={i}
                inView={inView}
              />
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="
              text-[0.7rem] font-semibold tracking-[0.15em] uppercase
              bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#080808]
              px-7 py-3.5
              transition-colors duration-200
            "
          >
            Obtenir mon score gratuit
          </motion.button>
        </div>

        {/* ── RIGHT: Score circle ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-10"
        >
          {/* Concentric circles */}
          <div className="relative flex items-center justify-center">
            {/* Outer ring */}
            <div className="w-72 h-72 rounded-full border border-white/[0.06] flex items-center justify-center">
              {/* Middle ring */}
              <div className="w-52 h-52 rounded-full border border-[#C9A84C]/10 flex items-center justify-center">
                {/* Inner ring */}
                <div className="w-36 h-36 rounded-full border border-[#C9A84C]/20 flex items-center justify-center bg-[#C9A84C]/[0.03]">
                  {/* Score */}
                  <div className="text-center">
                    <div className="font-cormorant font-light text-[3.5rem] text-[#C9A84C] leading-none">
                      {scoreCount}
                    </div>
                    <div className="text-[0.6rem] font-medium tracking-[0.15em] uppercase text-white/25 mt-2">
                      Score global
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative tick marks */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                className="absolute w-1.5 h-px bg-[#C9A84C]/20"
                style={{
                  transform: `rotate(${deg}deg) translateX(140px)`,
                  transformOrigin: "left center",
                }}
              />
            ))}
          </div>

          {/* Dimension pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {dimensions.map((d) => (
              <div
                key={d.label}
                className="flex items-center gap-2 border border-white/[0.06] px-4 py-2"
              >
                <span className="w-1 h-1 bg-[#C9A84C]/50 flex-shrink-0" />
                <span className="text-[0.6rem] font-medium tracking-[0.1em] uppercase text-white/30">
                  {d.label}
                </span>
                <span className="text-[0.65rem] font-light text-[#C9A84C]/60 font-cormorant">
                  {d.value}
                </span>
              </div>
            ))}
          </div>

          <p className="text-[0.65rem] font-light tracking-[0.1em] text-white/15 text-center uppercase">
            Score illustratif · Le vôtre sera calculé lors de l'audit
          </p>
        </motion.div>
      </div>
    </section>
  );
}