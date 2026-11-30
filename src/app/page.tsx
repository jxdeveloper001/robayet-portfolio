import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStrip from "@/components/TechStrip";
import StatsStrip from "@/components/StatsStrip";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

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
