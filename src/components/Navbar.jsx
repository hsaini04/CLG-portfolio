import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuMenu as Menu, LuX as X } from 'react-icons/lu';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-4 pt-6' : 'py-6 pt-8'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className={`flex items-center justify-between rounded-full backdrop-blur-xl border border-white/10 px-6 py-3 transition-all duration-500 ${scrolled ? 'shadow-glow-indigo bg-zinc-950/70 border-primary/20' : 'bg-surface/50 hover:bg-zinc-900/60'}`}>
          
          <a href="#" className="text-zinc-100 font-bold tracking-tight text-xl group relative">
            hardik
            <span className="text-primary transition-colors group-hover:text-white">.dev</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative px-2 py-1 text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300"
              >
                {link.name}
                <motion.span 
                   className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" 
                ></motion.span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-zinc-800/50 rounded-full text-zinc-300 hover:text-white hover:bg-primary/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute top-24 left-6 right-6 bg-zinc-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 flex flex-col space-y-2 md:hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-40 origin-top"
          >
            {navLinks.map((link, i) => (
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-zinc-300 font-semibold px-4 py-3 hover:bg-zinc-800 hover:text-white rounded-2xl transition-all duration-300 flex items-center justify-between group"
              >
                {link.name}
                <span className="opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary">→</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
