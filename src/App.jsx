import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const springConfig = { damping: 25, stiffness: 120 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    setIsMounted(true);
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 250); // Offset to perfectly center the 500px circle
      cursorY.set(e.clientY - 250);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="bg-background min-h-screen text-zinc-300 font-sans selection:bg-primary/30 selection:text-primary relative">
      
      {/* Prominent Grid & Subtle Blobs Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-90">
         {/* Bright Line Grid */}
         <div className="absolute inset-[-100%] bg-animated-grid" style={{ maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 5%, transparent 60%)', WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 5%, transparent 60%)' }}></div>
         
         {/* Soothing Blobs */}
         <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[100px] animate-soothing mix-blend-screen"></div>
         <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-secondary/10 rounded-full blur-[100px] animate-soothing mix-blend-screen" style={{ animationDelay: "-5s" }}></div>
      </div>

      {/* Global Mouse Glow */}
      {isMounted && (
        <motion.div
           style={{
              x: cursorX,
              y: cursorY,
           }}
           className="pointer-events-none fixed top-0 left-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] mix-blend-screen z-0 hidden lg:block"
        />
      )}

      {/* Main Content Wrapper (z-10 ensures it stays above the blur) */}
      <div className="relative z-10 w-full">
      <Navbar />
      
      <main>
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-borderSoft bg-zinc-950/50 py-8 text-center text-sm text-zinc-500">
         <p>© {new Date().getFullYear()} Hardik Saini. Built with React & Tailwind CSS.</p>
      </footer>

      {/* Resume Modal */}
      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
      </div>
    </div>
  );
}

export default App;
