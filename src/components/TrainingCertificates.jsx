import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const TrainingCertificates = () => {
  const logs = [
    {
      timestamp: "2023-08-15 14:32:01",
      module: "Mastering C++: OOP to Dynamic Programming",
      provider: "LPU",
      status: "VERIFIED"
    },
    {
      timestamp: "2023-05-12 09:14:22",
      module: "Fundamentals of Network Communication",
      provider: "Coursera",
      status: "VERIFIED"
    },
    {
      timestamp: "2022-11-04 11:45:10",
      module: "Computational Theory & Finite Automata",
      provider: "Infosys Springboard",
      status: "VERIFIED"
    },
    {
      timestamp: "2022-07-21 16:20:05",
      module: "Insights of AI & ML",
      provider: "IIT ROPAR",
      status: "VERIFIED"
    }
  ];

  return (
    <section id="certifications" className="py-24 border-t border-borderHard relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-white tracking-widest uppercase">
            // Exec Summary: Certifications &amp; Logs
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-borderHard to-transparent"></div>
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="bg-background/90 border border-borderHard rounded-sm relative overflow-hidden font-mono text-sm"
        >
          <div className="bg-gray-900 border-b border-gray-800 p-4 flex gap-4 text-gray-500">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500/50"></div>
              <div className="w-3 h-3 bg-yellow-500/50"></div>
              <div className="w-3 h-3 bg-green-500/50"></div>
            </div>
            <span>training_sys.log</span>
          </div>

          <div className="p-6 md:p-8 space-y-4">
            {logs.map((log, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 border-b border-gray-800/50 pb-4 last:border-0 last:pb-0"
              >
                <div className="text-gray-500 min-w-[180px]">[{log.timestamp}]</div>
                <div className="flex-1 text-gray-300">
                  <span className="text-cyberCyan mr-2">INFO:</span>
                  {log.module}
                </div>
                <div className="text-gray-500">
                  SRC: <span className="text-white">{log.provider}</span>
                </div>
                <div className="text-systemGreen bg-systemGreen/10 px-2 py-1 inline-block mt-2 md:mt-0 w-max">
                  {log.status}
                </div>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: logs.length * 0.15 }}
              className="pt-4 flex items-center gap-2 text-systemGreen"
            >
              <Terminal size={16} /> <span>Awaiting new input</span><span className="inline-block w-2.5 h-5 bg-systemGreen align-middle ml-1 animate-pulse"></span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainingCertificates;
