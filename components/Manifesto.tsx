"use client";
import { motion } from "framer-motion";

export default function Manifesto() {
  return (
    <section id="manifesto" className="py-40 bg-gd-black border-t border-white/5 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        
        {/* ACCROCHE VISUELLE EN GRANDS CARACTÈRES */}
        <div className="max-w-4xl mb-32">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-tight"
          >
            L'élite panafricaine ne cherche pas la visibilité. <br />
            <span className="italic text-gd-bronze font-normal">Elle assoit son autorité.</span>
          </motion.p>
        </div>

        {/* MOSAÏQUE ASYMÉTRIQUE ET DÉCALÉE (STYLE HIGH-FASHION / CORPORATE ÉLITE) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* BLOC DROIT, TRÈS HAUT, DÉCALÉ (5 COLONNES) */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] w-full border border-white/5 rounded-sm overflow-hidden bg-gd-dark p-2 group"
            >
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80" 
                alt="Leader Panafricain" 
                className="w-full h-full object-cover grayscale contrast-120 brightness-75 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gd-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 space-y-2">
                <span className="text-[9px] uppercase tracking-[0.4em] text-gd-bronze font-bold block">01 / L'IMAGE</span>
                <h3 className="font-serif text-2xl text-white font-light">Le Miroir du Pouvoir</h3>
              </div>
            </motion.div>

            {/* TEXTE COURT ET TRANCHANT EN DESSOUS DE L'IMAGE */}
            <p className="font-sans text-gd-muted text-base max-w-sm font-light leading-relaxed pl-2 border-l border-gd-bronze/30">
              Nous transformons l'influence brute en une architecture de communication intemporelle.
            </p>
          </div>

          {/* BLOC GAUCHE, PLUS BAS, PLUS GRAND ET DÉCALÉ (7 COLONNES) */}
          <div className="lg:col-span-7 lg:pt-48 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative aspect-[16/10] w-full border border-white/5 rounded-sm overflow-hidden bg-gd-dark p-2 group"
            >
              <img 
                src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80" 
                alt="Vision Élite Afrique" 
                className="w-full h-full object-cover grayscale contrast-110 brightness-70 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gd-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 space-y-2">
                <span className="text-[9px] uppercase tracking-[0.4em] text-gd-bronze font-bold block">02 / L'HÉRITAGE</span>
                <h3 className="font-serif text-2xl text-white font-light">Bâtir pour les Générations Futures</h3>
              </div>
            </motion.div>

            {/* DEUXIÈME TEXTE COURT */}
            <div className="max-w-md lg:pl-12">
              <p className="font-serif text-xl text-gray-300 font-light leading-relaxed">
                Goddess Agency conçoit l'écosystème numérique des dirigeants africains qui redéfinissent les règles du jeu mondial.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}