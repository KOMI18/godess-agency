"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const posts = [
  {
    tag: "Personal Branding",
    title: "Pourquoi votre LinkedIn ne vous rapporte rien — et comment changer ça",
    excerpt:
      "Publier sans stratégie, c'est parler dans le vide. Voici les trois erreurs que font 90% des dirigeants africains sur LinkedIn et comment les corriger.",
    date: "14 Jan 2025",
    readTime: "6 min",
    featured: true,
  },
  {
    tag: "Influence Africaine",
    title: "L'Indice d'Influence Africaine™ : comment mesurer ce que vous ne voyez pas",
    excerpt:
      "L'influence ne se réduit pas aux followers. Découvrez les six dimensions qui composent une autorité durable sur le continent africain.",
    date: "28 Déc 2024",
    readTime: "8 min",
    featured: false,
  },
  {
    tag: "Leadership",
    title: "Ce que les décideurs africains font différemment avec leur image",
    excerpt:
      "Analyse de 50 profils de dirigeants ayant transformé leur réputation en levier stratégique. Les patterns qui reviennent.",
    date: "10 Déc 2024",
    readTime: "5 min",
    featured: false,
  },
  {
    tag: "Stratégie",
    title: "Prise de parole publique : l'art de parler peu et d'être entendu partout",
    excerpt:
      "Les figures d'autorité qui marquent les esprits ne sont pas celles qui parlent le plus. Voici leur méthode.",
    date: "2 Déc 2024",
    readTime: "4 min",
    featured: false,
  },
  {
    tag: "Personal Branding",
    title: "Héritage vs notoriété : quelle différence pour un dirigeant africain ?",
    excerpt:
      "La notoriété se construit vite et s'effondre encore plus vite. L'héritage, lui, résiste au temps. Comment construire le second.",
    date: "18 Nov 2024",
    readTime: "7 min",
    featured: false,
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

function FeaturedPost({
  post,
  inView,
}: {
  post: (typeof posts)[0];
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative col-span-1 md:col-span-2
        p-10 lg:p-12
        border-r border-b border-white/[0.06]
        overflow-hidden cursor-pointer
        transition-colors duration-300
        ${hovered ? "bg-[#111]" : "bg-transparent"}
      `}
    >
      {/* Top gold line */}
      <div
        className="absolute top-0 left-0 h-[1px] bg-[#C9A84C] transition-all duration-500"
        style={{ width: hovered ? "100%" : "30%" }}
      />

      {/* Featured label */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[#C9A84C]/60 border border-[#C9A84C]/20 px-3 py-1">
          À la une
        </span>
        <span className="text-[0.6rem] font-medium tracking-[0.15em] uppercase text-white/20">
          {post.tag}
        </span>
      </div>

      <h3 className="font-cormorant font-light text-[1.8rem] md:text-[2.2rem] leading-[1.2] text-white mb-5 max-w-xl transition-colors duration-300"
        style={{ color: hovered ? "#fff" : "rgba(255,255,255,0.85)" }}
      >
        {post.title}
      </h3>

      <p className="text-[0.85rem] font-light leading-[1.9] text-white/35 max-w-lg mb-8">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-[0.65rem] tracking-[0.1em] uppercase text-white/20">
          <span>{post.date}</span>
          <span className="w-1 h-1 bg-white/20 rounded-full" />
          <span>{post.readTime} de lecture</span>
        </div>

        <div
          className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.15em] uppercase transition-all duration-300"
          style={{ color: hovered ? "#C9A84C" : "rgba(201,168,76,0.4)" }}
        >
          Lire l'article
          <span
            className="inline-block transition-transform duration-300"
            style={{ transform: hovered ? "translateX(4px)" : "translateX(0)" }}
          >
            →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function PostCard({
  post,
  index,
  inView,
}: {
  post: (typeof posts)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.25 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative p-8 lg:p-10
        border-r border-b border-white/[0.06]
        overflow-hidden cursor-pointer
        transition-colors duration-300
        ${hovered ? "bg-[#111]" : "bg-transparent"}
      `}
    >
      {/* Top gold line */}
      <div
        className="absolute top-0 left-0 h-[1px] bg-[#C9A84C] transition-all duration-500"
        style={{ width: hovered ? "100%" : "0%" }}
      />

      {/* Arrow top right */}
      <div
        className="absolute top-8 right-8 text-[#C9A84C] text-lg transition-all duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translate(0,0)" : "translate(-4px,4px)",
        }}
      >
        ↗
      </div>

      {/* Tag */}
      <div className="text-[0.6rem] font-medium tracking-[0.2em] uppercase text-[#C9A84C]/50 mb-5">
        {post.tag}
      </div>

      {/* Title */}
      <h3
        className="font-cormorant font-light text-[1.2rem] leading-[1.35] mb-4 transition-colors duration-300 pr-8"
        style={{ color: hovered ? "#fff" : "rgba(255,255,255,0.75)" }}
      >
        {post.title}
      </h3>

      {/* Excerpt */}
      <p className="text-[0.78rem] font-light leading-[1.8] text-white/30 mb-7 line-clamp-3">
        {post.excerpt}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-3 text-[0.6rem] tracking-[0.1em] uppercase text-white/20">
        <span>{post.date}</span>
        <span className="w-1 h-1 bg-white/15 rounded-full" />
        <span>{post.readTime}</span>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);

  const featured = posts.find((p) => p.featured)!;
  const rest = posts.filter((p) => !p.featured);

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="px-8 md:px-12 lg:px-16 py-28 lg:py-36 bg-[#0e0e0e]"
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
              Insights
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant font-light text-[2.6rem] md:text-[3.2rem] leading-[1.1] text-white"
          >
            La pensée
            <br />
            <em className="italic text-[#C9A84C]">Goddess.</em>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 lg:self-end"
        >
          <p className="text-[0.85rem] font-light leading-[1.9] text-white/40">
            Analyses, réflexions et décryptages sur le personal branding,
            l'influence et le leadership africain.
          </p>
          <button
            className="
              self-start group flex items-center gap-3
              text-[0.65rem] font-semibold tracking-[0.15em] uppercase
              text-[#C9A84C]/50 hover:text-[#C9A84C]
              transition-colors duration-200
            "
          >
            Voir tous les articles
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </motion.div>
      </div>

      {/* ── Posts grid ── */}
      <div className="border-t border-l border-white/[0.06] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* Featured — spans 2 cols */}
        <FeaturedPost post={featured} inView={inView} />

        {/* First secondary post — stacks under featured on md */}
        <PostCard post={rest[0]} index={0} inView={inView} />

        {/* Remaining posts */}
        {rest.slice(1).map((post, i) => (
          <PostCard key={post.title} post={post} index={i + 1} inView={inView} />
        ))}
      </div>

      {/* ── Bottom note ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-10 flex items-center gap-6"
      >
        <div className="w-12 h-px bg-white/10" />
        <p className="text-[0.65rem] font-light tracking-[0.12em] uppercase text-white/20">
          Nouveaux articles chaque semaine
        </p>
      </motion.div>
    </section>
  );
}