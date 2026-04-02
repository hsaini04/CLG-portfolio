import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuX as X, LuDownload as Download } from 'react-icons/lu';

const ResumeModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
        >
          <motion.div
             initial={{ scale: 0.95, y: 20 }}
             animate={{ scale: 1, y: 0 }}
             exit={{ scale: 0.95, y: 20 }}
             transition={{ duration: 0.3 }}
             className="relative bg-surface border border-borderSoft rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col"
          >
             {/* Header */}
             <div className="flex justify-between items-center p-6 border-b border-borderSoft bg-zinc-900/50">
                <div>
                   <h2 className="text-2xl font-bold text-white tracking-tight">Curriculum Vitae</h2>
                   <p className="text-zinc-400 text-sm">Hardik Saini - Software Engineer</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors focus:outline-none"
                >
                   <X size={24} />
                </button>
             </div>
             
             {/* PDF Viewer Body */}
             <div className="flex-grow p-6 overflow-hidden bg-zinc-950/50 flex flex-col">
                <div className="w-full h-full rounded-xl overflow-hidden border border-borderSoft relative flex bg-zinc-900/50">
                  <iframe 
                    src="/resume.pdf" 
                    title="Resume CV"
                    className="w-full h-full border-0 absolute inset-0"
                  />
                </div>
             </div>
             
             {/* Footer Button */}
             <div className="p-6 border-t border-borderSoft bg-zinc-900/50 flex justify-end">
                <a 
                   href="/resume.pdf" 
                   download="Hardik_Saini_Resume.pdf"
                   className="flex items-center gap-2 bg-primary hover:bg-primaryHover text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-glow-indigo"
                >
                   <Download size={18} />
                   Download CV
                </a>
             </div>
             
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
