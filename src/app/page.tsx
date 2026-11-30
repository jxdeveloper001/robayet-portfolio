import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStrip from "@/components/TechStrip";
import StatsStrip from "@/components/StatsStrip";

/** Below-fold sections load as separate chunks (still server-rendered, so no
 *  layout shift) and hydrate after the first paint — the initial bundle stays
 *  small and the page becomes interactive sooner, instead of one long
 *  main-thread block on phones. */
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Faq = dynamic(() => import("@/components/Faq"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TechStrip />
        <StatsStrip />
        <Skills />
        <Projects />
        <Achievements />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
