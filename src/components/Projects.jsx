import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuExternalLink as ExternalLink, LuGithub as Github, LuX as X } from 'react-icons/lu';

const Projects = () => {
  const [selectedId, setSelectedId] = useState(null);

  const projectsData = [
    {
      id: "unimart",
      title: "Uni Mart",
      subtitle: "Full-Stack scalable e-commerce infrastructure.",
      description: "Uni Mart is a robust full-stack e-commerce architecture engineered for high concurrency and extremely fast product load times. It achieves a 35% time reduction in content delivery by streamlining database queries and utilizing extensive client-side hydration optimizations.",
      architecture: [
        "Architected and implemented a responsive platform enabling users to browse, manage carts, place orders, and track deliveries.",
        "Engineered, integrated, and secured dynamic frontend-backend workflows using RESTful APIs, state management, and role-based authentication.",
        "Accelerated UI loading, refined task completion efficiency by ~45%, and increased overall user engagement by ~40% through strict React.js optimizations."
      ],
      highlight: "35% load time reduction. Role-based Authentication.",
      tech: ["<React.js />", "<Node.js />", "<Express.js />", "<MongoDB />", "<Tailwind CSS />"],
      link: "#",
      github: "https://github.com/hsaini04/Unimart-Frontend"
    },
    {
      id: "khojbazaar",
      title: "Find Bazaar (KhojBazaar)",
      subtitle: "Geolocation Shop Discovery Platform.",
      description: "A highly dynamic geolocation web platform designed to map and display nearby local business deals in real-time. Designed to bridge the gap between offline retailers and online deal-seekers.",
      architecture: [
        "Built a location-aware web interface to digitally showcase nearby businesses seamlessly without native apps.",
        "Designed and implemented dynamic local listings, highly responsive UI, and backend geolocation integration for real-time querying.",
        "Boosted user engagement by 35% and increased local deal discovery efficiency by ~50% using a highly scalable MERN stack."
      ],
      highlight: "50% increase in local discovery. Real-time Maps API.",
      tech: ["<React />", "<Google Maps API />", "<Socket.io />", "<Express />", "<Mongo />"],
      link: "#",
      github: "https://github.com/hsaini04/KhojBazaar"
    },
    {
      id: "carhub",
      title: "Car Hub / Car Wash UI",
      subtitle: "Console-based Performance Management System.",
      description: "A deeply optimized C++ console system handling complex business logic, billing, service selection, and routing entirely in-memory without the overhead of an external relational database.",
      architecture: [
        "Designed a structured console interface to manage strict service logic and immediate billing generation.",
        "Engineered a modular, robust C++ application using extensive file-operations, strict input validation, and memory-safe design patterns.",
        "Reduced input-related system errors by 90% and enhanced overall operational execution time by 40% over traditional systems."
      ],
      highlight: "90% error reduction. Zero DB overhead.",
      tech: ["<C++ />", "<Memory Mgmt />", "<OOP Interfaces />", "<File I/O />"],
      link: "#", 
      github: "https://github.com/hsaini04/carwash-ui"
    }
  ];

  return (
    <section id="projects" className="py-24 relative selection:bg-primary/30 selection:text-primary min-h-screen overflow-hidden group/section">
      {/* Background Effects */}
      <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-5s" }}></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
             <div className="h-px bg-zinc-800 w-12"></div>
             <h3 className="text-secondary font-medium tracking-widest text-sm uppercase">Selected Works</h3>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Featured Projects</h2>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {projectsData.map((project, idx) => (
            <motion.div
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileHover={{ scale: 1.02, translateY: -8 }}
              whileTap={{ scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-surface border border-borderSoft rounded-2xl p-8 flex flex-col h-full cursor-pointer relative overflow-hidden group shadow-lg hover:shadow-glow-indigo/50"
            >
              {/* Animated Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150 transform group-hover:-translate-x-12 group-hover:-translate-y-12"></div>

              <motion.div layoutId={`header-${project.id}`} className="flex justify-between items-start mb-4 z-10 relative">
                 <motion.h3 layoutId={`title-${project.id}`} className="text-2xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
                    {project.title}
                 </motion.h3>
              </motion.div>
              
              <motion.p layoutId={`subtitle-${project.id}`} className="text-zinc-400 leading-relaxed mb-6 z-10 flex-grow relative line-clamp-3">
                {project.subtitle}
              </motion.p>
              
              <div className="flex flex-wrap gap-2 mt-auto z-10 relative">
                 {project.tech.slice(0,3).map((tag, tIdx) => (
                   <span key={tIdx} className="font-mono text-xs text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                     {tag}
                   </span>
                 ))}
                 {project.tech.length > 3 && (
                   <span className="font-mono text-xs text-zinc-500 bg-zinc-800/50 px-2 py-1 rounded">+{project.tech.length - 3}</span>
                 )}
              </div>

              {/* View More Indicator */}
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 text-primary">
                 <ExternalLink size={20} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Expandable Modal / Overlay */}
      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Expanded Card */}
            {projectsData.map(project => project.id === selectedId && (
              <motion.div
                layoutId={`card-${project.id}`}
                key="modal"
                className="bg-surface w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-borderSoft shadow-glow-indigo relative z-10 flex flex-col relative"
              >
                {/* Header */}
                <div className="sticky top-0 bg-surface/90 backdrop-blur-xl border-b border-borderSoft p-6 md:p-10 flex justify-between items-start z-20">
                  <motion.div layoutId={`header-${project.id}`}>
                    <motion.h3 layoutId={`title-${project.id}`} className="text-3xl md:text-5xl font-bold text-white mb-2">
                      {project.title}
                    </motion.h3>
                    <motion.p layoutId={`subtitle-${project.id}`} className="text-primary text-lg font-medium">
                      {project.subtitle}
                    </motion.p>
                  </motion.div>
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="p-3 bg-zinc-900 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6 md:p-10 space-y-12">
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-secondary"></div>
                       Project Overview
                    </h4>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-primary"></div>
                       Architecture & Key Contributions
                    </h4>
                    <ul className="space-y-3">
                      {project.architecture.map((point, i) => (
                        <li key={i} className="text-zinc-400 flex items-start gap-4">
                          <span className="text-primary mt-1 opacity-50">▹</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <p className="text-zinc-300 font-medium">
                       <span className="text-secondary mr-2 tracking-wide uppercase text-sm">Key Highlight:</span>
                       {project.highlight}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-white"></div>
                       Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((tag, tIdx) => (
                        <span key={tIdx} className="font-mono text-sm text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="p-6 md:p-10 border-t border-borderSoft bg-zinc-950/50 flex flex-wrap gap-4 rounded-b-3xl">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
                  >
                    <Github size={20} /> View Source / Code
                  </a>
                  {project.link !== "#" && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-2 bg-primary hover:bg-primaryHover text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-glow-indigo"
                    >
                      <ExternalLink size={20} /> Live Preview
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
