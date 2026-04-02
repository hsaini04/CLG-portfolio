import React from 'react';
import { motion } from 'framer-motion';
import { LuAward as Award, LuMedal as Medal, LuTarget as Target, LuHeart as Heart, LuUsers as Users } from 'react-icons/lu';
import { FaAws } from 'react-icons/fa';
import { SiGoogle } from 'react-icons/si';

const achievementsData = [
  "Top percentile in NPTEL Privacy and Security in Online Social Media.",
  "Runner Up in Code Kaze by Coding Ninjas.",
  "GD runners-up at LPU."
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden group/section">
      {/* Background Effects */}
      <div className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-1s" }}></div>
      <div className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium mb-8"
          >
            <Award className="text-yellow-500" size={20} />
            Milestones & Goals
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Achievements & <span className="text-primary italic">Aspirations</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
           {/* Achievements Column */}
           <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-surface/50 backdrop-blur-xl border border-borderSoft p-8 md:p-10 rounded-3xl hover:border-yellow-500/30 transition-colors duration-500 shadow-lg relative overflow-hidden group"
           >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center gap-4 mb-8 relative z-10">
                 <div className="p-4 bg-yellow-500/10 text-yellow-500 rounded-2xl group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                    <Medal size={28} />
                 </div>
                 <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">Achievements</h3>
              </div>
              <ul className="space-y-6 relative z-10">
                 {achievementsData.map((ach, i) => (
                   <li key={i} className="flex items-start gap-5 text-zinc-400 group-hover:text-zinc-200 transition-colors bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                      <div className="mt-1 flex-shrink-0 text-yellow-500/80 bg-yellow-500/10 p-1.5 rounded-lg">
                         <Target size={18} />
                      </div>
                      <span className="leading-relaxed text-lg">{ach}</span>
                   </li>
                 ))}
              </ul>
           </motion.div>

           {/* Certifications & Aspirations Column */}
           <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-surface/50 backdrop-blur-xl border border-borderSoft p-8 md:p-10 rounded-3xl hover:border-primary/30 transition-colors duration-500 shadow-lg relative overflow-hidden group"
           >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center gap-4 mb-8 relative z-10">
                 <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform shadow-glow-indigo">
                    <Award size={28} />
                 </div>
                 <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">Aspirations</h3>
              </div>
              
              <p className="text-zinc-400 mb-8 leading-relaxed text-lg relative z-10">
                 Pushing my technical boundaries constantly. Here are my upcoming goals for professional certifications and open-source contributions:
              </p>
              
              <div className="space-y-5 relative z-10">
                 <div className="flex items-center gap-5 p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-orange-500/50 hover:bg-zinc-800 transition-all duration-300 cursor-default group/card">
                    <div className="p-3 bg-white/5 rounded-xl group-hover/card:bg-orange-500/10 transition-colors">
                       <FaAws size={36} className="text-[#ff9900]" />
                    </div>
                    <div>
                       <h4 className="text-white font-medium text-lg mb-1">AWS Certified Solutions Architect</h4>
                       <span className="inline-block px-2.5 py-0.5 bg-orange-500/10 text-orange-400 text-xs font-mono rounded-full border border-orange-500/20">Targeting 2026</span>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-5 p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-green-500/50 hover:bg-zinc-800 transition-all duration-300 cursor-default group/card">
                    <div className="p-3 bg-white/5 rounded-xl group-hover/card:bg-green-500/10 transition-colors text-white group-hover/card:text-green-500">
                       <SiGoogle size={32} />
                    </div>
                    <div>
                       <h4 className="text-white font-medium text-lg mb-1">Google Summer of Code (GSoC)</h4>
                       <span className="inline-block px-2.5 py-0.5 bg-green-500/10 text-green-400 text-xs font-mono rounded-full border border-green-500/20">Upcoming Aspirant</span>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Social Work & Volunteering */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-2 mt-12 bg-surface/50 backdrop-blur-xl border border-borderSoft p-8 md:p-10 rounded-3xl hover:border-pink-500/30 transition-colors duration-500 shadow-lg relative overflow-hidden group max-w-5xl mx-auto"
        >
           <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10 w-full mb-8">
              <div className="p-4 bg-pink-500/10 text-pink-500 rounded-2xl group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(236,72,153,0.2)]">
                 <Heart size={28} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-2">Social Volunteering</h3>
                <span className="inline-block px-3 py-1 bg-pink-500/10 text-pink-400 text-sm font-mono rounded-full border border-pink-500/20">Samaj Kalyan Shiksha Samiti, Sonipat</span>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <p className="text-zinc-400 leading-relaxed text-lg flex items-start gap-4">
                 <Users size={32} className="text-pink-500/50 flex-shrink-0 mt-1" />
                 Volunteered to support and care for elderly citizens and orphaned children. Contributed to community welfare programs, providing emotional and structural support to marginalized individuals.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 text-zinc-400 bg-zinc-900/50 p-3.5 rounded-xl border border-white/5">
                   <div className="mt-1 flex-shrink-0 text-pink-500/80 bg-pink-500/10 p-1.5 rounded">
                      <Target size={14} />
                   </div>
                   <span className="leading-relaxed">Elderly Support & Care</span>
                </li>
                <li className="flex items-start gap-4 text-zinc-400 bg-zinc-900/50 p-3.5 rounded-xl border border-white/5">
                   <div className="mt-1 flex-shrink-0 text-pink-500/80 bg-pink-500/10 p-1.5 rounded">
                      <Target size={14} />
                   </div>
                   <span className="leading-relaxed">Orphaned Children Welfare</span>
                </li>
              </ul>
           </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Achievements;
