import React from 'react';
import { motion } from 'framer-motion';
import { LuArrowRight as ArrowRight, LuFileText as FileText } from 'react-icons/lu';

const Hero = ({ onOpenResume }) => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-32 pb-20 justify-center relative overflow-hidden group/section">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column - Image */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
           className="relative flex justify-center lg:justify-start order-1 lg:order-none"
        >
          <motion.div 
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative w-72 h-96 md:w-80 md:h-[450px]"
          >
            {/* Subtle Gradient Glow Background */}
            <div className="absolute inset-0 bg-primary/30 blur-[60px] rounded-full scale-110 translate-x-4 translate-y-4 transition-all duration-700 hover:scale-125 hover:bg-primary/40"></div>
            <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full scale-110 -translate-x-4 -translate-y-4"></div>
            
            {/* Portrait Image */}
            <div className="relative w-full h-full bg-zinc-900 border border-white/10 hover:border-primary/50 transition-colors duration-500 rounded-3xl overflow-hidden flex flex-col justify-end group shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:shadow-[0_0_60px_rgba(99,102,241,0.4)]">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 z-10 transition-opacity duration-500 group-hover:opacity-60"></div>
              <img 
                src="/hero-image2.jpg" 
                alt="Hardik Saini"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
              />
              <div className="relative z-20 p-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <p className="font-mono text-xs text-primary bg-primary/20 backdrop-blur-md border border-primary/30 w-max px-3 py-1.5 rounded inline-block shadow-lg">{'<Developer />'}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column - Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 order-2 lg:order-none"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              Hi, I'm <span className="text-primary relative inline-block group">
                 Hardik Saini
                 <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 rounded-full"></span>
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-zinc-400 font-medium tracking-wide">
              Engineering real-time systems & scalable web experiences.
            </h2>
          </div>
          
          <p className="text-zinc-400 text-lg leading-relaxed max-w-xl group relative">
            Architecturing high-performance systems and dynamic web environments. I focus on developing fluid, modern user interfaces and resilient backend architectures, seamlessly translating technical vision into functional, elegant applications.
            <span className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              className="group flex items-center gap-3 bg-primary hover:bg-white hover:text-primary text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-glow-indigo hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              View Work
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenResume}
              className="group flex items-center gap-3 border border-borderSoft bg-surface/50 hover:bg-zinc-800 text-zinc-300 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:border-zinc-500 hover:text-white"
            >
              <FileText size={20} className="group-hover:-rotate-12 transition-transform duration-300" />
              View Resume
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
