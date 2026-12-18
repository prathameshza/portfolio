import { useCallback, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/HeroSection";
import About from "@/components/AboutSection";
import Experience from "@/components/ExperienceSection";
import ProductsSection from "@/components/ProductsSection";
import Projects from "@/components/ProjectsSection";
import Skills from "@/components/SkillsSection";
import Credentials from "@/components/CredentialsSection";
import Contact from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [query, setQuery] = useState("");

  const search = useCallback((value: string) => {
    setQuery(value);
    window.requestAnimationFrame(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const clear = useCallback(() => setQuery(""), []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="top">
        <Hero onSearch={search} />
        <About />
        <Experience />
        <ProductsSection />
        <Projects query={query} onClear={clear} />
        <Skills query={query} onClear={clear} />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
