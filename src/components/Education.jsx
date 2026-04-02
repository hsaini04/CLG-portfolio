import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LuGraduationCap as GraduationCap, LuBookOpen as BookOpen } from 'react-icons/lu';

const educationData = [
  {
    period: "2023 - Present",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Lovely Professional University",
    description: "CGPA: 7.6. Focusing on full-stack development, cloud computing, and real-time architectures.",
    icon: <GraduationCap size={24} />
  },
  {
    period: "2021 - 2022",
    degree: "12th Standard (Senior Secondary)",
    institution: "Shiva Shiksha Sadan School",
    description: "Specialized in Sciences. Achieved 87.8%.",
    icon: <BookOpen size={24} />
  },
  {
    period: "2019 - 2020",
    degree: "10th Standard",
    institution: "Shiva Shiksha Sadan School",
    description: "Secured 89%. Built a strong foundation in mathematics and other tech subjects.",
    icon: <BookOpen size={24} />
  }
];

const Education = () => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="education" ref={ref} className="py-32 relative overflow-hidden group/section">
      {/* Background Effects */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-4s" }}></div>
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium mb-8"
          >
            <GraduationCap className="text-primary" size={20} />
            Academic Timeline
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            My <span className="text-primary italic">Education</span> Journey
          </motion.h2>
        </div>

        {/* Dynamic Tree Timeline */}
        <div className="relative max-w-4xl mx-auto">
           {/* Center Background Line */}
           <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-zinc-800 transform md:-translate-x-1/2 rounded-full"></div>
           
           {/* Animated Fill Line */}
           <motion.div 
             className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2 rounded-full origin-top"
             style={{ scaleY }}
           ></motion.div>

           {educationData.map((item, index) => {
             const isEven = index % 2 === 0;
             return (
               <div key={index} className="relative flex items-center justify-between md:odd:flex-row-reverse group/item mb-16 last:mb-0">
                  {/* Glowing Icon Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="absolute left-6 md:left-1/2 w-14 h-14 rounded-full bg-zinc-950 border-4 border-primary text-white flex items-center justify-center transform -translate-x-1/2 shadow-[0_0_20px_rgba(99,102,241,0.5)] z-20 group-hover/item:scale-110 transition-transform duration-300"
                  >
                    {item.icon}
                  </motion.div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-[45%]"></div>

                  {/* Interactive Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="w-full md:w-[45%] pl-20 md:pl-0"
                  >
                     <div className="bg-surface/50 backdrop-blur-md p-8 rounded-3xl border border-borderSoft hover:border-primary/50 transition-colors duration-500 relative overflow-hidden group/card shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-glow-indigo">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-mono text-sm rounded-full mb-4 border border-primary/20">{item.period}</span>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-snug">{item.degree}</h3>
                        <h4 className="text-zinc-400 font-medium mb-4 text-lg">{item.institution}</h4>
                        <p className="text-zinc-500 leading-relaxed text-base">{item.description}</p>
                     </div>
                  </motion.div>
               </div>
             );
           })}
        </div>
      </div>
    </section>
  );
};

export default Education;
