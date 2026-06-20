"use client";
import { motion } from "framer-motion";
import { WebcamIcon, ArrowUpRight } from "lucide-react";

// Fausses données basées sur son vrai type de contenu LinkedIn d'autorité
const LINKEDIN_POSTS = [
  {
    id: 1,
    tag: "Personal Branding",
    title: "Pourquoi les dirigeants africains doivent arrêter de déléguer leur silence.",
    excerpt: "Le silence n’est plus une stratégie de discrétion, c’est un abandon de terrain. En 2026, si vous ne racontez pas votre histoire, vos concurrents mondiaux inventeront votre place...",
    metrics: "+45K impressions • 120 partages",
    date: "Mai 2026"
  },
  {
    id: 2,
    tag: "Stratégie d'Influence",
    title: "Le paradoxe de la modestie dans le corporate panafricain.",
    excerpt: "On nous apprend à être discrets. Mais sur l'échiquier international, la discrétion non stratégique est assimilée à une absence d'ambition. Voici comment inverser la tendance sans perdre son authenticité...",
    metrics: "+32K impressions • 84 partages",
    date: "Avril 2026"
  },
  {
    id: 3,
    tag: "Étude de Cas",
    title: "Comment nous avons repositionné l'image d'un CEO dans la Tech en 90 jours.",
    excerpt: "Zéro présence en ligne à une autorité citée par les plus grands médias économiques du continent. Retour sur une stratégie de contenu millimétrée centrée sur la transmission et l'héritage...",
    metrics: "+60K impressions • 210 partages",
    date: "Mars 2026"
  }
];

export default function LinkedInFeed() {
  return (
    <section className="py-40 bg-gd-dark border-t border-white/5 px-6 relative">
      <div className="container mx-auto">
        
        {/* EN-TÊTE DE LA SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gd-bronze">
              <WebcamIcon size={18} strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Pensée d'Autorité</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-medium">
              Le Journal de <br />
              <span className="italic text-gd-bronze">l'Influence.</span>
            </h2>
          </div>
          
          <motion.a 
            whileHover={{ scale: 1.02 }}
            href="https://linkedin.com/in/ornellatchuente" // Son vrai profil
            target="_blank"
            className="group flex items-center gap-3 border-b border-gd-bronze/40 pb-2 text-xs uppercase tracking-widest text-gd-platinum hover:text-gd-bronze transition-colors duration-300"
          >
            Rejoindre ses 30 000+ abonnés sur LinkedIn 
            <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </div>

        {/* GRILLE DES POSTS VERSION "HAUTE COUTURE" */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {LINKEDIN_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative bg-gd-black border border-white/5 p-8 rounded-sm flex flex-col justify-between min-h-[400px] hover:border-gd-bronze/30 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(140,120,83,0.03)]"
            >
              <div className="space-y-6">
                {/* Tag & Date */}
                <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-gd-muted">
                  <span className="text-gd-bronze font-bold">{post.tag}</span>
                  <span>{post.date}</span>
                </div>

                {/* Titre */}
                <h3 className="font-serif text-xl sm:text-2xl text-white font-light group-hover:text-gd-bronze transition-colors duration-300 leading-snug">
                  {post.title}
                </h3>

                {/* Extrait */}
                <p className="font-sans text-gd-muted text-sm font-light leading-relaxed line-clamp-4">
                  {post.excerpt}
                </p>
              </div>

              {/* Métriques / Pied de carte */}
              <div className="pt-6 border-t border-white/5 flex justify-between items-center mt-8">
                <span className="text-[10px] text-white/40 font-mono tracking-wider">{post.metrics}</span>
                <span className="text-gd-bronze opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              
              {/* Ligne d'accentuation discrète au survol */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gd-bronze/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>

        {/* NOTE DE VALEUR POUR LE PROSPECT */}
        {/* <p className="text-center text-gd-muted text-xs font-light tracking-wide mt-16 max-w-xl mx-auto">
          * Note pour Ornella : Vos idées sur LinkedIn sont votre plus grand actif. Cette section synchronise automatiquement vos meilleurs textes pour transformer vos lecteurs en clients de l'agence.
        </p> */}

      </div>
    </section>
  );
}