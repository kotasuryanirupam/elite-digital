import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 100 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 px-8 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl text-center flex flex-col items-center z-10"
      >
        {/* Glowing Hero Badge */}
        <motion.div 
          variants={itemVariants}
          className="hero-badge inline-flex items-center gap-2.5 px-5 py-2 mb-8 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.02)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="font-mono text-[10px] text-accent tracking-widest uppercase">NEXT-GEN DIGITAL ARCHITECTURE</span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="hero-heading font-syne text-[40px] leading-[1.1] md:text-[80px] font-extrabold mb-8 tracking-tighter gradient-text-hero select-none"
        >
          Revolutionizing Your <br className="hidden md:inline"/>Digital Narrative.
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="hero-desc font-outfit text-base md:text-xl text-on-surface-variant mb-12 max-w-3xl leading-relaxed"
        >
          We fuse elite craftsmanship with precision neural data to architect high-impact digital experiences for visionaries and market leaders.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="hero-actions flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Magnetic>
            <button className="shimmer-btn bg-primary text-white hover:bg-white hover:text-black px-12 py-5 rounded-full font-mono text-xs font-bold tracking-widest transition-all duration-300 hover:shadow-[0_0_40px_var(--primary-glow)]">
              SCALE SYSTEM
            </button>
          </Magnetic>
          <Magnetic>
            <a 
              href="#work" 
              className="inline-block glass-panel text-white border border-white/10 hover:border-white/40 px-12 py-5 rounded-full font-mono text-xs font-bold tracking-widest transition-all duration-300"
            >
              VIEW MASTERWORKS
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
