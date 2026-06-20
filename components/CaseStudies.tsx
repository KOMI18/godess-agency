"use client";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowRight, Activity } from "lucide-react";

const CASES = [
  {
    id: "case-01",
    client: "Le Leader de la Tech Panafricaine",
    role: "CEO & Fondateur (Fintech)",
    challenge: "Inconnu du grand public malgré une levée de fonds historique de 40M$. Besoin d'asseoir sa légitimité face aux régulateurs institutionnels.",
    result: "Positionné comme le visage de l'innovation africaine : 3 tribunes dans Forbes Africa, keynotes aux plus grands sommets du continent, confiance restaurée auprès des institutions.",
    tag: "Changement de Stature"
  },
  {
    id: "case-02",
    client: "La Haute Dirigeante Institutionnelle",
    role: "Secrétaire Générale / Secteur Public",
    challenge: "Une expertise technique incontestée mais un déficit d'image publique bloquant son ascension vers des instances décisionnelles internationales.",
    result: "Création d'un écosystème de pensée d'autorité (Thought Leadership) sur LinkedIn et Twitter. Élue parmi les 50 femmes les plus influentes du continent en 6 mois.",
    tag: "Influence Souveraine"
  },
  {
    id: "case-03",
    client: "Le Bâtisseur Immobilier",
    role: "Président de Groupe",
    challenge: "Une image perçue comme trop 'traditionnelle' ralentissant l'attraction de capitaux et de fonds d'investissements étrangers de nouvelle génération.",
    result: "Refonte complète de son storytelling orienté 'Héritage et Durabilité'. Alignement de son image avec les standards des investisseurs de Wall Street et de Londres.",
    tag: "Alignement de Capitaux"
  }
];

export default function CaseStudies() {
  return (
    <section className="py-40 bg-gd-black border-t border-white/5 px-6 relative">
      <div className="container mx-auto">
        
        {/* EN-TÊTE INTRODUISANT LA CONFIDENTIALITÉ */}
        <div className="max-w-3xl mb-24 space-y-4">
          <div className="flex items-center gap-3 text-gd-bronze">
            <ShieldAlert size={16} strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Protocole de Discrétion</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-medium">
            Preuves de Prestige & <br />
            <span className="italic text-gd-bronze">Impact Réel.</span>
          </h2>
          <p className="font-sans text-gd-muted text-sm font-light max-w-xl leading-relaxed">
            Par respect pour la haute stature de nos clients (ministres, grands patrons, diplomates), leurs identités exactes restent confidentielles. Leurs résultats, eux, sont indiscutables.
          </p>
        </div>

        {/* LISTE DES COMPTES RENDUS DE POUVOIR */}
        <div className="space-y-6">
          {CASES.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative bg-gd-dark border border-white/5 rounded-sm p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-gd-bronze/30 transition-all duration-500"
            >
              {/* Index & Titre (4 Colonnes) */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-gd-bronze font-bold">{item.id}</span>
                  <span className="text-[9px] uppercase tracking-widest bg-gd-bronze/10 text-gd-bronze px-2 py-0.5 rounded-sm font-semibold">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-white font-light group-hover:text-gd-bronze transition-colors duration-300">
                  {item.client}
                </h3>
                <p className="text-xs text-gd-muted uppercase tracking-wider">{item.role}</p>
              </div>

              {/* Le Problème (4 Colonnes) */}
              <div className="lg:col-span-4 space-y-1">
                <h4 className="text-[9px] uppercase tracking-[0.2em] text-gd-muted font-bold">Le Défi Stratégique</h4>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  {item.challenge}
                </p>
              </div>

              {/* Le Résultat Choc (4 Colonnes) */}
              <div className="lg:col-span-4 lg:pl-6 space-y-2 relative">
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gd-bronze/20 hidden lg:block" />
                <div className="space-y-1">
                  <h4 className="text-[9px] uppercase tracking-[0.2em] text-gd-bronze font-bold flex items-center gap-1.5">
                    <Activity size={10} /> Métriques d'Impact
                  </h4>
                  <p className="text-sm text-white font-light leading-relaxed">
                    {item.result}
                  </p>
                </div>
              </div>

              {/* Petite flèche de luxe au survol */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 hidden lg:block text-gd-bronze">
                <ArrowRight size={20} strokeWidth={1} />
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}