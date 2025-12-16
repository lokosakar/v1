"use client";
import { useState } from "react";
import { ReactLenis } from "lenis/react"; 
import CustomCursor from "./components/Cursor/CustomCursor";
import Intro from "./components/Intro/Intro";
import HeroSection from "./components/Hero/HeroSection";
import AboutSection from "./components/About/AboutSection";
import SkillsSection from "./components/Skills/SkillsSection";
import ProjectSection from "./components/Projects/ProjectSection";
import ContactSection from "./components/Contact/ContactSection";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <ReactLenis root>
      <CustomCursor />
      
   
      <Intro onComplete={() => setIntroFinished(true)} />

     
      <main style={{ 
        opacity: introFinished ? 1 : 0, 
        transition: "opacity 1.5s ease",
        visibility: introFinished ? "visible" : "hidden"
      }}>
        
        <HeroSection />
        
        <AboutSection />
        
        <SkillsSection />
        
        <ProjectSection />
        
        <ContactSection />

      </main>
    </ReactLenis>
  );
}