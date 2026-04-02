import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/10 relative z-10 glass-card">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>&copy; {new Date().getFullYear()} Hardik Saini. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-2 text-brandPurple/80 font-medium font-mono text-sm">
          <Code2 size={16} /> Built with React & Tailwind
        </div>

        <button 
          onClick={scrollToTop}
          className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 hover:text-brandBlue hover:border-brandBlue/50 text-gray-400 group"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} className="transform group-hover:-translate-y-1 transition-transform" />
        </button>
        
      </div>
    </footer>
  );
};

export default Footer;
