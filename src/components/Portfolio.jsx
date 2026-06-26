import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Tilt from './Tilt';
import Magnetic from './Magnetic';

export default function Portfolio() {
  return (
    <section className="relative py-section-padding-y px-8 bg-surface-container-lowest/30 border-t border-b border-white/5" id="work">
      <div className="max-w-container-max mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-xs text-primary mb-3">// PORTFOLIO</span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Masterworks & Interventions</h2>
            <p className="font-outfit text-on-surface-variant text-base md:text-lg max-w-xl">
              A curated selection of our high-impact interventions across the digital landscape.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8 }}
          >
            <Magnetic>
              <button className="font-mono text-xs text-primary border-b border-primary/50 hover:border-primary hover:pb-1.5 transition-all">
                EXPLORE FULL ARCHIVE &rarr;
              </button>
            </Magnetic>
          </motion.div>
        </div>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, type: 'spring', damping: 20 }}
            className="md:col-span-8"
          >
            <Tilt className="group relative rounded-xl overflow-hidden glass-card h-[450px]">
              <img 
                className="w-full h-full object-cover opacity-60 transition-all duration-[1000ms] ease-out group-hover:scale-105 group-hover:opacity-80" 
                alt="TechCorp Rebrand Portfolio" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYE7s0PX-xxzvBFNfsuawhfVoiby0vvsGUHhxgrpo-NCKJam-9hsnkRtzkT0VStjhW3Ao8n1qTqRhPSpl7WP4mgcgxaGeBERu3C6auF1G9AXkR7-2SlMWxzcqZtwP7V1etkocM1AcYTsrHDcJyvsyXFPTcaZLeAfHhkX1wSEUeQ1_i_b0puFd9YO0AUR2WQV4TaKeWbdQ8TprIYZ7Q2mVjqrlLwE9oiufNDxLxcSK32pFCUUS-JV9CyeQTE8OeNrGeaT5Z5RRhUg4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div>
                  <span className="font-mono text-xs text-primary mb-2 block">// BRANDING</span>
                  <h4 className="text-2xl font-bold">TechCorp Identity</h4>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/5">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </Tilt>
          </motion.div>
          
          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, type: 'spring', damping: 20 }}
            className="md:col-span-4"
          >
            <Tilt className="group relative rounded-xl overflow-hidden glass-card h-[450px]">
              <img 
                className="w-full h-full object-cover opacity-60 transition-all duration-[1000ms] ease-out group-hover:scale-105 group-hover:opacity-80" 
                alt="LuxMarket Growth Portfolio" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc-ocWt8k0Py1vwHr0ZRY8l_IZhUGyESN5Ma4Yztb4q6x_4yZASw13obY4oUNmFqAr2izzSWKRbkcBzPD_cdzTHEQHvE7-sROKuYg_4LhwNQ9cNhoganz6GnYfAH60OJFS2bM6nPqrqVUKxgmn6YXI6Ng8FJ41FrKvgkrtWzxNYFUKflrhTAm4cXuMiaxZd3W90ulLyeuiE9QXbjgckyQ_2CWFCZ8TNcHIsuKeou5U5ZJ0WYXxwDk2EcEY57gj99FfhObJS2NbrX8"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div>
                  <span className="font-mono text-xs text-accent mb-2 block">// STRATEGY</span>
                  <h4 className="text-2xl font-bold">LuxMarket Ascent</h4>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/5">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </Tilt>
          </motion.div>
          
          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, type: 'spring', damping: 20 }}
            className="md:col-span-12"
          >
            <Tilt className="group relative rounded-xl overflow-hidden glass-card h-[450px]">
              <img 
                className="w-full h-full object-cover opacity-50 transition-all duration-[1000ms] ease-out group-hover:scale-103 group-hover:opacity-75" 
                alt="FinEdge Dashboard Ecosystem" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXyCzQHOWmmEpypeA23Ny752Ca_VR0GyYdGwSIIpgeyL4Lm4OketqM8WIo4kpV9unlADNySdNl2OxfeTc7Sv2qcbFSH-ib8_twSgFBKgGoESo8LRjhi6PKwIGN7hiVq1l7bhqJnOvbIDUM3JYUriMILL4lLKLZMRa178iV80eQP8FewjQusBZW72y6zr_oLO_LRk6h4-4g9YJ9lkNXnlqQHrEv_SWqi7M_jxCEZicmTUEew3ZVteEqfU18B7aGmfzNhM6tNQAoA1o"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div>
                  <span className="font-mono text-xs text-secondary mb-2 block">// FINTECH</span>
                  <h4 className="text-2xl md:text-3xl font-bold">FinEdge Interface</h4>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/5">
                  <ArrowUpRight className="w-6 h-6 text-white" />
                </div>
              </div>
            </Tilt>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
