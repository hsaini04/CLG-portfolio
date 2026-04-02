import React from 'react';
import { motion } from 'framer-motion';
import { LuMail as Mail, LuGithub as Github, LuLinkedin as Linkedin, LuSend as Send, LuPhone as Phone } from 'react-icons/lu';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden group/section">
      {/* Background Effects */}
      <div className="absolute top-[-5%] left-[-5%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-soothing" style={{ animationDelay: "-6s" }}></div>
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left - Avatar and Message */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="flex flex-col text-center lg:text-left h-full justify-center"
        >
          <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
             <div className="h-px bg-zinc-800 w-12 hidden md:block group-hover/section:bg-primary/50 transition-colors duration-700 w-24"></div>
             <h3 className="text-secondary font-medium tracking-widest text-sm uppercase">Get In Touch</h3>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-8">
            Let's build <br /> 
            <motion.span 
              whileHover={{ rotate: 2, scale: 1.05 }}
              className="text-primary italic inline-block mt-2 transition-transform duration-300 transform origin-left"
            >
              something amazing.
            </motion.span>
          </h2>

          <div className="flex flex-col items-center md:items-start gap-8 mt-8">
             <motion.div 
               whileHover={{ scale: 1.1, rotate: 5 }}
               transition={{ type: "spring", stiffness: 300 }}
               className="relative w-28 h-28 rounded-full border-2 border-primary/50 overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_50px_rgba(99,102,241,0.6)] hover:border-primary transition-all duration-500 cursor-pointer group"
             >
                <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full z-10 mix-blend-overlay"></div>
                <img 
                   src="/avatar.jpg" 
                   alt="Avatar"
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
             </motion.div>
             <p className="text-zinc-400 text-lg max-w-sm hover:text-zinc-300 transition-colors duration-300">
                Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
             </p>
             <div className="flex items-center gap-3 text-zinc-300 font-medium bg-zinc-900/50 border border-zinc-800 px-6 py-3 rounded-2xl shadow-inner">
                <Phone size={20} className="text-primary" />
                +91 9671543286
             </div>
             <div className="flex gap-4">
                <motion.a 
                  whileHover={{ y: -5 }} 
                  href="mailto:sainihardik371@gmail.com" 
                  className="p-4 bg-zinc-900 border border-zinc-800 hover:border-primary/50 hover:bg-zinc-800 hover:text-primary transition-colors rounded-2xl text-zinc-300 shadow-lg hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]"
                >
                  <Mail size={24} />
                </motion.a>
                <motion.a 
                  whileHover={{ y: -5 }} 
                  href="https://github.com/hsaini04" 
                  target="_blank" rel="noreferrer" 
                  className="p-4 bg-zinc-900 border border-zinc-800 hover:border-primary/50 hover:bg-zinc-800 hover:text-primary transition-colors rounded-2xl text-zinc-300 shadow-lg hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]"
                >
                  <Github size={24} />
                </motion.a>
                <motion.a 
                  whileHover={{ y: -5 }} 
                  href="https://linkedin.com/in/hardik371" 
                  target="_blank" rel="noreferrer" 
                  className="p-4 bg-zinc-900 border border-zinc-800 hover:border-primary/50 hover:bg-zinc-800 hover:text-primary transition-colors rounded-2xl text-zinc-300 shadow-lg hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]"
                >
                  <Linkedin size={24} />
                </motion.a>
             </div>
          </div>
        </motion.div>

        {/* Right - Contact Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
           <form className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-6 relative group/form hover:border-primary/30 transition-colors duration-500" onSubmit={(e) => e.preventDefault()}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-[2rem] pointer-events-none opacity-0 group-hover/form:opacity-100 transition-opacity duration-700"></div>

              <div className="flex flex-col gap-2 relative z-10 group/input">
                 <label htmlFor="name" className="text-sm font-medium text-zinc-400 group-focus-within/input:text-primary transition-colors duration-300">Name</label>
                 <input 
                   type="text" 
                   id="name" 
                   className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white hover:border-zinc-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-zinc-900 transition-all duration-300 shadow-inner placeholder-zinc-700"
                   placeholder="John Doe"
                 />
              </div>
              <div className="flex flex-col gap-2 relative z-10 group/input">
                 <label htmlFor="email" className="text-sm font-medium text-zinc-400 group-focus-within/input:text-primary transition-colors duration-300">Email</label>
                 <input 
                   type="email" 
                   id="email" 
                   className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white hover:border-zinc-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-zinc-900 transition-all duration-300 shadow-inner placeholder-zinc-700"
                   placeholder="john@example.com"
                 />
              </div>
              <div className="flex flex-col gap-2 relative z-10 group/input">
                 <label htmlFor="message" className="text-sm font-medium text-zinc-400 group-focus-within/input:text-primary transition-colors duration-300">Message</label>
                 <textarea 
                   id="message" 
                   rows="4"
                   className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white hover:border-zinc-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-zinc-900 transition-all duration-300 resize-none shadow-inner placeholder-zinc-700"
                   placeholder="Your message here..."
                 ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 mt-6 bg-primary hover:bg-white hover:text-primary text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] group relative z-10"
              >
                Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
           </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
