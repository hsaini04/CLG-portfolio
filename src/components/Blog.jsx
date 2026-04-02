import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "Architecting a Highly Scalable Chat Application with Socket.io",
      preview: "A deep dive into the challenges of building real-time systems, handling concurrent connections, and scaling Redis pub/sub across multiple node instances.",
      date: "Mar 15, 2026",
      readTime: "8 min read",
      category: "System Design"
    },
    {
      id: 2,
      title: "Optimizing Memory Management in C++ Game Engines",
      preview: "Exploring custom memory allocators to prevent fragmentation and reduce CPU cache misses in high-performance rendering pipelines.",
      date: "Feb 28, 2026",
      readTime: "12 min read",
      category: "C++ / Game Dev"
    },
    {
      id: 3,
      title: "The Magic of Framer Motion & Glassmorphism",
      preview: "How to craft 'anti-gravity' premium user interfaces that feel alive using React, Tailwind CSS, and Framer Motion orchestrations.",
      date: "Jan 10, 2026",
      readTime: "6 min read",
      category: "Frontend UI/UX"
    }
  ];

  return (
    <section id="blog" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Case Studies & <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">Writing</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto rounded-full mb-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl flex flex-col h-full border-white/5 hover:border-pink-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mb-6">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 group-hover:border-pink-500/30 transition-colors">
                  {post.category}
                </span>
                <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-glow transition-colors leading-snug">
                {post.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {post.preview}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10 text-sm font-medium">
                <span className="text-gray-500">{post.date}</span>
                <a href="#" className="flex items-center gap-2 text-pink-400 group-hover:text-pink-300 transition-colors">
                  Read More <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
