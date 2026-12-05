import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Preloader from '../components/ui/Preloader';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import ContinueExploring from '../components/sections/ContinueExploring';
import TheFullStory from '../components/sections/TheFullStory';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Education from '../components/sections/Education';
import ContactBanner from '../components/sections/ContactBanner';

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <AnimatePresence mode="wait">
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      <div className="min-h-screen selection:bg-[#ff4829]/20 selection:text-[#171412] overflow-x-hidden relative bg-[#f6f4f0] text-[#171412]">
        {/* Top Dynamic Scroll Progress Indicator in Editorial Vermilion */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#ff4829] origin-left z-50"
          style={{ scaleX }}
        />

        {/* Editorial Header / Navbar */}
        <Navbar />

        {/* Main Portfolio Sections */}
        <main>
          <Hero />
          <ContinueExploring />
          <TheFullStory />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <ContactBanner />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
