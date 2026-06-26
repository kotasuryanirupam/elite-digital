import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.94, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 80 },
    },
  };

  return (
    <section className="relative py-section-padding-y px-8" id="testimonials">
      <div className="max-w-container-max mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8 }}
          className="section-header text-center mb-24 flex flex-col items-center"
        >
          <span className="font-mono text-xs text-primary mb-3">// CLIENT TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">What Visionaries Say</h2>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        </motion.div>
        
        {/* Testimonials Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Testimonial 1 */}
          <motion.div 
            variants={cardVariants}
            className="testimonial-card glass-card p-12 rounded-xl text-left relative flex flex-col justify-between h-full group"
          >
            <div>
              {/* Elegant Quote Container to avoid any text overlap */}
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-8 transition-colors duration-500 group-hover:bg-primary group-hover:text-black">
                <Quote className="w-5 h-5" />
              </div>
              <p className="font-outfit text-lg md:text-xl italic mb-10 text-on-surface leading-relaxed relative z-10">
                "Elite Digital didn't just market our product; they re-engineered our entire brand narrative. Our ROI increased by 300% within the first two quarters."
              </p>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-variant border-2 border-primary/20">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Marcus Thorne CEO" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdJiRgDz6T08Z7MJVaK1esW1Q-CzJAJ0xgA_4lOE1rw3MF7PyLwbxjS9zLtFR1V3eOdkOreOejfWyzbxPY0fuTZcGbQKGs-9pFemb50vtJSWEuMNEOXwdTDIPel4e8rW_zFK-qUzzeZMT7TAxVM4o6xCJMElS1niYLvFEKL33963vzI1W6cL4KAifRPJlS-ds4cFRsQ_ktvyrMK9twLXehTVWNvpsLfVVgFeFmcLMSSv1ntw_o6PTDgMxcJSaMl2J2jCNIdMkq9VM"
                />
              </div>
              <div>
                <p className="font-syne text-base font-bold text-white leading-tight">Marcus Thorne</p>
                <p className="font-mono text-[9px] text-primary tracking-widest uppercase">CEO, AERONAUTICS GLOBAL</p>
              </div>
            </div>
          </motion.div>
          
          {/* Testimonial 2 */}
          <motion.div 
            variants={cardVariants}
            className="testimonial-card glass-card p-12 rounded-xl text-left relative flex flex-col justify-between h-full group"
          >
            <div>
              {/* Elegant Quote Container to avoid any text overlap */}
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-8 transition-colors duration-500 group-hover:bg-primary group-hover:text-black">
                <Quote className="w-5 h-5" />
              </div>
              <p className="font-outfit text-lg md:text-xl italic mb-10 text-on-surface leading-relaxed relative z-10">
                "The level of technical precision and aesthetic craftsmanship is unparalleled. They are truly the elite of the digital world."
              </p>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-variant border-2 border-primary/20">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Elena Rossi Founder" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwiL17DYebbZ8MWZLY-5HKSIuAaG14eaKxk0M6NpSCOXTK-j__h1_ZjjkH3EjmtFo33YZwDmmjmp50GXIFMRWGsfLc5ELTOrqTWzNYueAVQMoyiJlxEpOICLVAgKwvikeZMeqCnp-4dAtnf9usTc-QYCmiljVWjngaXPaYvubxsOAQcLL1LPbmm2SoRNzPAF1uX6o6NYSMNS52fwc8ZfkaeRmND65ZRl67Zw0-TXSIhm678m_KlmXQR6b03qqO1bLMgjAtfQNHwXE"
                />
              </div>
              <div>
                <p className="font-syne text-base font-bold text-white leading-tight">Elena Rossi</p>
                <p className="font-mono text-[9px] text-primary tracking-widest uppercase">FOUNDER, NEOSYSTEMS</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
