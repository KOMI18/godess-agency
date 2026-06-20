"use client";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import CaseStudies from "@/components/CaseStudies";
import LinkedInFeed from "@/components/LinkedInFeed";
import Marquee from "@/components/Marque";
import Services from "@/components/Services";
import Results from "@/components/Result";
import Clients from "@/components/Clients";
import Blog from "@/components/Blog";
import InfluenceIndex from "@/components/InfluenceIndex";
import CTA from "@/components/CTA";

export default function DemoPage() {
  return (
    <main className="relative min-h-screen">
      {/* Subtile lueur en arrière-plan pour casser l'uniformité du noir */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gd-bronze/5 blur-[150px] pointer-events-none" />
      
      <Hero />
      <Marquee />
      <Services />
      <Results  />
      <Clients />
      <Blog />
      <InfluenceIndex />
      <CTA />
      {/* <Manifesto /> */}
      {/* <CaseStudies /> */}
      {/* <LinkedInFeed /> */}
      
    
    </main>
  );
}