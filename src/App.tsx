import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { MinecraftCanvas } from './components/MinecraftCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { AboutMe } from './sections/AboutMe';
import { MySkills } from './sections/MySkills';
import { CreativeProcess } from './sections/CreativeProcess';
import { LatestJournal } from './sections/LatestJournal';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track scroll position to synchronize 3D camera and active nav links
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      const sectionIds = ['hero', 'projects', 'about', 'skills', 'journal', 'contact'];
      const viewportMid = scrollY + window.innerHeight * 0.4;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (viewportMid >= top && viewportMid < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#F8F6F0] text-[#173420] selection:bg-[#447028] selection:text-white overflow-x-hidden font-body">
      {/* Persistent 3D Minecraft Voxel World & Canvas */}
      <MinecraftCanvas scrollProgress={scrollProgress} />

      {/* Floating Navigation Bar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Portfolio Sections */}
      <main className="relative z-10 flex flex-col">
        {/* 1. Hero Section */}
        <Hero
          onExploreWork={() => handleNavigate('projects')}
          onScrollDown={() => handleNavigate('projects')}
        />

        {/* 2. Featured Projects Section */}
        <FeaturedProjects />

        {/* 3. About Me Section */}
        <AboutMe />

        {/* 4. My Skills Section */}
        <MySkills />

        {/* 5. Creative Process Section */}
        <CreativeProcess />

        {/* 6. Latest Journal Section */}
        <LatestJournal />

        {/* 7. Final Contact Section */}
        <ContactSection />
      </main>
    </div>
  );
}
