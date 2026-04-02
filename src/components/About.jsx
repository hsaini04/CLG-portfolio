import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = () => {
  const codeRef = useRef(null);
  const isInView = useInView(codeRef, { once: true, margin: "-100px" });
  const [displayedCode, setDisplayedCode] = useState("");
  const codeString = `{
  "developer": "Hardik Saini",
  "focus": [
    "Real-time Systems",
    "Scalable Architectures",
    "UX Optimization"
  ],
  "philosophy": {
    "performance": "O(1) where possible",
    "design": "Form follows function",
    "learning": "Continuous integration"
  },
  "status": "Ready for new challenges"
}`;

  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    let timeoutId;

    const typeCode = () => {
      setDisplayedCode(codeString.slice(0, i));
      if (i <= codeString.length) {
        i++;
        timeoutId = setTimeout(typeCode, 40); // Slower typing speed
      } else {
        // Wait 4 seconds when fully typed, then reset and loop!
        timeoutId = setTimeout(() => {
          i = 0;
          typeCode();
        }, 4000);
      }
    };

    typeCode();
    return () => clearTimeout(timeoutId);
  }, [isInView]);
  return (
    <section id="about" className="py-24 relative overflow-hidden group/section">
      {/* Background Effects */}
      <div className="absolute top-0 left-[20%] w-[30vw] h-[30vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-[35vw] h-[35vw] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-2s" }}></div>
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent z-0"></div>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left text */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="space-y-8"
        >
          <div className="flex items-center gap-4 mb-4">
             <div className="h-px bg-zinc-800 w-12 group-hover/section:w-24 transition-all duration-700 ease-out group-hover/section:bg-primary/50 hidden md:block"></div>
             <h3 className="text-secondary font-medium tracking-widest text-sm uppercase">System Philosophy</h3>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Building with <br />
            <motion.span 
              whileHover={{ letterSpacing: "4px", color: "#6366f1" }} 
              className="text-primary italic inline-block transition-all duration-500"
            >
               Precision
            </motion.span>
          </h2>
          <div className="space-y-6 text-zinc-400 text-lg leading-relaxed relative">
             <div className="absolute -left-6 top-2 bottom-2 w-1 bg-zinc-900 rounded-full overflow-hidden">
                <div className="w-full h-1/2 bg-gradient-to-b from-primary to-transparent opacity-0 group-hover/section:opacity-100 group-hover/section:translate-y-full transition-all duration-[2s] ease-in-out"></div>
             </div>
            <p className="hover:text-zinc-300 transition-colors duration-300">
              I , as a Computer Science and Engineering student  dedicated to building scalable web experiences and high-performance software. With a strong command of C++, JavaScript, and the MERN stack, I specialize in transforming complex requirements into intuitive, fast-loading applications. Recently, I've engineered everything from location-aware discovery platforms to full-stack e-commerce systems that significantly reduce page load times and boost user engagement. I thrive on tackling algorithmic challenges  and building cloud-ready systems that are as reliable under the hood as they are seamless to the user.
            </p>
            <p className="hover:text-zinc-300 transition-colors duration-300">
              I prioritize writing code that is clean, secure, and understandable. By marrying performance with elegant UI design, I build products that feel effortless to the end user.
            </p>
          </div>
        </motion.div>

        {/* Right - Code Editor Card */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative group perspective-[1000px]"
        >
          {/* Subtle Glow */}
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 group-hover:scale-100 transition-transform duration-1000"></div>
          
          <motion.div 
             whileHover={{ rotateX: 5, rotateY: -5, scale: 1.02 }}
             transition={{ type: "spring", stiffness: 300, damping: 20 }}
             className="relative bg-[#0d0d0f] border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden hover:border-primary/30 transition-colors duration-500"
          >
            
            {/* Window Controls */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-zinc-900/80 backdrop-blur-md">
              <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] shadow-[0_0_10px_#ff5f56] opacity-80 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-[0_0_10px_#ffbd2e] opacity-80 group-hover:opacity-100 transition-opacity delay-75"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-[0_0_10px_#27c93f] opacity-80 group-hover:opacity-100 transition-opacity delay-150"></div>
              <p className="ml-4 text-xs font-mono text-zinc-500 flex-grow text-center group-hover:text-zinc-400 transition-colors">core_principles.json</p>
            </div>
            
            {/* Editor Body */}
            <div className="p-8 font-mono text-sm sm:text-base leading-relaxed overflow-x-auto text-zinc-300 relative group-hover:text-white transition-colors duration-500 min-h-[300px]">
              <pre ref={codeRef}>
                <code>
                  {displayedCode}
                  <motion.span 
                    animate={{ opacity: [1, 0] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }} 
                    className="inline-block w-2.5 h-4 bg-primary ml-1 align-middle" 
                  />
                </code>
              </pre>
            </div>
            
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default About;
