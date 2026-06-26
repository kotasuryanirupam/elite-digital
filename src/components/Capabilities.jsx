import React from 'react';
import { motion } from 'framer-motion';
import { Brush, TrendingUp, Sparkles } from 'lucide-react';
import Tilt from './Tilt';

export default function Capabilities() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 80 },
    },
  };

  return (
    <section className="relative py-section-padding-y px-8 border-t border-white/5" id="services">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8 }}
          className="section-header text-center mb-24 flex flex-col items-center"
        >
          <span className="font-mono text-xs text-primary mb-3">// CAPABILITIES</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Elite Craftsmanship</h2>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        </motion.div>
        
        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants}>
            <Tilt className="glass-card p-10 rounded-xl flex flex-col items-start gap-8 group h-full">
              <div className="flex flex-col gap-6 w-full h-full justify-between">
                <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-black">
                  <Brush className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">Strategic Branding</h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                    Defining your identity through elite design systems and psychological narrative-building that resonates with high-tier demographics.
                  </p>
                </div>
              </div>
            </Tilt>
          </motion.div>
          
          {/* Card 2 */}
          <motion.div variants={itemVariants}>
            <Tilt className="glass-card p-10 rounded-xl flex flex-col items-start gap-8 group h-full border-primary/30 bg-primary/[0.02]">
              <div className="flex flex-col gap-6 w-full h-full justify-between">
                <div className="w-14 h-14 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-black">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">Precision Performance</h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                    Algorithmic marketing precision that optimizes every touchpoint for maximum ROI, driven by real-time neural data analysis.
                  </p>
                </div>
              </div>
            </Tilt>
          </motion.div>
          
          {/* Card 3 */}
          <motion.div variants={itemVariants}>
            <Tilt className="glass-card p-10 rounded-xl flex flex-col items-start gap-8 group h-full">
              <div className="flex flex-col gap-6 w-full h-full justify-between">
                <div className="w-14 h-14 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary transition-all duration-500 group-hover:bg-secondary group-hover:text-black">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">Content Innovation</h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                    Immersive digital content strategies that leverage the latest in AI-enhanced creative production and cinematic storytelling.
                  </p>
                </div>
              </div>
            </Tilt>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
