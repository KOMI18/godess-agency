"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };
  const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
  }),
};
  return (
    <section className="relative h-screen  text-center flex flex-col justify-between pt-32 pb-12 px-6 overflow-hidden">
      
      {/* Filigrane d'arrière-plan très subtil */}
      <div className="absolute right-0 bottom-0 translate-x-1/3 translate-y-1/4 font-serif text-[30vw] font-bold text-white/[0.01] select-none uppercase pointer-events-none">
        Goddess
      </div>

      <div className="container mx-auto  items-center my-auto relative z-10">
        
        {/* TEXTE D'IMPACT (7 COLONNES) */}
        <div className="lg:col-span-8 text-center space-y-10">
          <div className="space-y-4">
           
            
            <h1 className="font-serif text-5xl sm:text-7xl xl:text-8xl font-medium leading-[1.05] tracking-tight text-white">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="block"
              >
                Nous façonnons <span className="italic text-gd-bronze">l'image,</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="block text-reveal"
              >
                vous construisez l'histoire.
              </motion.span>
            </h1>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-sans  text-gd-muted text-lg sm:text-xl font-light leading-relaxed"
          >
            L'agence conseil des leaders d'élite qui transforment leur influence en un héritage durable.
          </motion.p>

         
        </div>

        {/* VISUEL DE PRESTIGE (4 COLONNES) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="lg:col-span-4 relative hidden lg:block"
        >
          {/* Lueur arrière */}
          <div className="absolute inset-0 bg-gd-bronze/10 blur-[60px] rounded-full scale-75" />
          
       
        </motion.div>

      </div>

      {/* INDICATEUR DE SCROLL MINIMALISTE */}
      <div className="container mx-auto px-6 flex justify-center items-center relative z-10">
          <motion.div
          // variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="flex flex-wrap items-center gap-6"
        >
          <button
            onClick={() => handleScroll("#contact")}
            className="
              text-[0.7rem] font-semibold tracking-[0.15em] uppercase
              bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#080808]
              px-7 py-3.5
              transition-colors duration-200
            "
          >
            Demander un audit
          </button>

          <button
            onClick={() => handleScroll("#services")}
            className="
              group flex items-center gap-3
              text-[0.7rem] font-medium tracking-[0.15em] uppercase
              text-white/40 hover:text-white
              transition-colors duration-200
            "
          >
            Découvrir l'approche
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </motion.div>
      </div>

    </section>
  );
}

// "use client";

// import { useEffect, useRef } from "react";
// import { motion } from "framer-motion";

// const fadeUp = {
//   hidden: { opacity: 0, y: 32 },
//   visible: (delay = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
//   }),
// };

// export default function Hero() {
//   const lineRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const onScroll = () => {
//       if (lineRef.current) {
//         const progress = Math.min(window.scrollY / 400, 1);
//         lineRef.current.style.opacity = String(1 - progress);
//       }
//     };
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleScroll = (href: string) => {
//     document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-hidden pt-16">

//       {/* ── LEFT COLUMN ── */}
//       <div className=" justify-center px-8 md:px-12 lg:px-16 py-20 lg:py-0 relative z-10">

//         {/* Eyebrow */}
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0.1}
//           className="flex items-center gap-4 mb-10"
//         >
//           <span className="w-10 h-px bg-[#C9A84C]" />
//           <span className="text-[0.65rem] font-medium tracking-[0.25em] uppercase text-[#C9A84C]">
//             Maison panafricaine de personal branding
//           </span>
//         </motion.div>

//         {/* Title */}
//         <motion.h1
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0.2}
//           className="font-cormorant font-light text-[3.2rem] md:text-[4rem] lg:text-[4.5rem] leading-[1.05] tracking-[-0.02em] text-white mb-8"
//         >
//           Nous façonnons
//           <br />
//           <em className="italic text-[#C9A84C]">l'image.</em>
//           <br />
//           <strong className="font-semibold">
//             Vous construisez
//             <br />
//             l'histoire.
//           </strong>
//         </motion.h1>

//         {/* Description */}
//         <motion.p
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0.35}
//           className="text-[0.85rem] font-light leading-[1.9] text-white/40 max-w-sm mb-12"
//         >
//           Personal branding & influence stratégique pour décideurs,
//           bâtisseurs et figures publiques africaines.{" "}
//           <span className="text-white/60">Image. Pouvoir. Héritage.</span>
//         </motion.p>

//         {/* Actions */}
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           custom={0.5}
//           className="flex flex-wrap items-center gap-6"
//         >
//           <button
//             onClick={() => handleScroll("#contact")}
//             className="
//               text-[0.7rem] font-semibold tracking-[0.15em] uppercase
//               bg-[#C9A84C] hover:bg-[#E8D5A3] text-[#080808]
//               px-7 py-3.5
//               transition-colors duration-200
//             "
//           >
//             Demander un audit
//           </button>

//           <button
//             onClick={() => handleScroll("#services")}
//             className="
//               group flex items-center gap-3
//               text-[0.7rem] font-medium tracking-[0.15em] uppercase
//               text-white/40 hover:text-white
//               transition-colors duration-200
//             "
//           >
//             Découvrir l'approche
//             <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
//               →
//             </span>
//           </button>
//         </motion.div>

//         {/* Scroll indicator */}
//         <div
//           ref={lineRef}
//           className="absolute bottom-10 left-8 md:left-12 lg:left-16 flex items-center gap-4 transition-opacity duration-300"
//         >
//           <div className="w-14 h-px bg-white/20" />
//           <span className="text-[0.6rem] font-medium tracking-[0.2em] uppercase text-white/25">
//             Défiler
//           </span>
//         </div>
//       </div>

//       {/* ── RIGHT COLUMN ── */}
//       <div className="relative hidden lg:block overflow-hidden">

//         {/* Background texture */}
//         <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#111]" />

//         {/* Large G watermark */}
//         <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
//           <span
//             className="font-cormorant font-semibold text-[#C9A84C]"
//             style={{ fontSize: "22rem", opacity: 0.04, lineHeight: 1 }}
//           >
//             G
//           </span>
//         </div>

//         {/* Left gradient overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-transparent" />

//         {/* Decorative lines */}
//         <motion.div
//           initial={{ scaleY: 0 }}
//           animate={{ scaleY: 1 }}
//           transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
//           style={{ transformOrigin: "top" }}
//           className="absolute top-[18%] right-[18%] w-px h-28 bg-gradient-to-b from-transparent via-[#C9A84C]/50 to-transparent"
//         />
//         <motion.div
//           initial={{ scaleX: 0 }}
//           animate={{ scaleX: 1 }}
//           transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
//           style={{ transformOrigin: "left" }}
//           className="absolute bottom-[28%] left-[18%] h-px w-20 bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent"
//         />

//         {/* Stat card */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
//           className="
//             absolute bottom-12 right-10
//             bg-[#080808]/90 border border-white/[0.08]
//             px-7 py-5
//             backdrop-blur-sm
//           "
//         >
//           <div className="font-cormorant text-[2.8rem] font-light text-[#C9A84C] leading-none">
//             +200
//           </div>
//           <div className="text-[0.6rem] font-medium tracking-[0.15em] uppercase text-white/35 mt-2">
//             Décideurs accompagnés
//           </div>
//         </motion.div>

//         {/* Second stat */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
//           className="
//             absolute top-16 right-10
//             bg-[#080808]/80 border border-white/[0.06]
//             px-5 py-4
//             backdrop-blur-sm
//           "
//         >
//           <div className="font-cormorant text-[2rem] font-light text-[#C9A84C] leading-none">
//             14
//           </div>
//           <div className="text-[0.6rem] font-medium tracking-[0.15em] uppercase text-white/30 mt-1.5">
//             Pays africains
//           </div>
//         </motion.div>

//         {/* Diagonal accent */}
//         <div
//           className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-[#C9A84C]/10"
//           style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
//         />
//       </div>

//       {/* Mobile right-column background (visible on small screens) */}
//       <div className="absolute inset-0 lg:hidden pointer-events-none">
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#080808]/60" />
//         <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none">
//           <span className="font-cormorant font-semibold text-[#C9A84C]" style={{ fontSize: "18rem" }}>
//             G
//           </span>
//         </div>
//       </div>

//     </section>
//   );
// }