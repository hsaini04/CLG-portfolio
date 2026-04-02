import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SiTailwindcss, SiJavascript, SiExpress, SiCplusplus,
  SiMysql, SiMongodb, SiPostman
} from 'react-icons/si';
import { 
  FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaPython, 
  FaPhp, FaJava, FaGithub, FaGitAlt, FaAws, FaBootstrap 
} from 'react-icons/fa';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('Frontend');

  const categories = ['Frontend', 'Backend', 'Database & Tools'];

  const skillData = {
    'Frontend': [
      { name: "React.js", icon: <FaReact size={32} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={32} /> },
      { name: "JavaScript", icon: <SiJavascript size={32} /> },
      { name: "HTML5", icon: <FaHtml5 size={32} /> },
      { name: "CSS3", icon: <FaCss3Alt size={32} /> },
      { name: "Bootstrap", icon: <FaBootstrap size={32} /> },
    ],
    'Backend': [
      { name: "Node.js", icon: <FaNodeJs size={32} /> },
      { name: "Express.js", icon: <SiExpress size={32} /> },
      { name: "Python", icon: <FaPython size={32} /> },
      { name: "C++", icon: <SiCplusplus size={32} /> },
      { name: "Java", icon: <FaJava size={32} /> },
      { name: "PHP", icon: <FaPhp size={32} /> },
    ],
    'Database & Tools': [
      { name: "MongoDB", icon: <SiMongodb size={32} /> },
      { name: "MySQL", icon: <SiMysql size={32} /> },
      { name: "AWS", icon: <FaAws size={32} /> },
      { name: "Git", icon: <FaGitAlt size={32} /> },
      { name: "GitHub", icon: <FaGithub size={32} /> },
      { name: "Postman", icon: <SiPostman size={32} /> },
    ]
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden min-h-screen flex items-center">
      {/* Background Effects */}
      <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-3s" }}></div>
      <div className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Header */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mb-16 text-center md:text-left flex flex-col items-center md:items-start"
        >
          <div className="flex items-center gap-4 mb-4">
             <div className="h-px bg-zinc-800 w-12 hidden md:block"></div>
             <h3 className="text-secondary font-medium tracking-widest text-sm uppercase">Technical Ecosystem</h3>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Tools & Technologies</h2>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === cat ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {activeTab === cat && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/20 border border-primary/50 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {skillData[activeTab].map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ 
                     scale: 1.05, 
                     translateY: -5,
                     boxShadow: "0 0 25px rgba(99, 102, 241, 0.15)"
                  }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group bg-surface border border-borderSoft rounded-2xl p-6 flex flex-col items-center justify-center gap-4 cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="text-zinc-500 group-hover:text-primary transition-colors duration-300 z-10">
                    {skill.icon}
                  </div>
                  
                  <h4 className="text-zinc-300 font-medium z-10 group-hover:text-white transition-colors duration-300">
                    {skill.name}
                  </h4>
                  
                  <div className="absolute -bottom-10 opacity-0 group-hover:opacity-100 group-hover:bottom-2 transition-all duration-300 z-10">
                     <div className="w-1 h-1 rounded-full bg-secondary"></div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
