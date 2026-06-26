import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqItems = [
    {
      q: 'What is the typical onboarding timeline?',
      a: 'We typically initiate our strategic deep-dive within 48 hours of contract signing, with full project deployment occurring within 14-21 business days depending on complexity.',
    },
    {
      q: 'Do you provide custom performance reporting?',
      a: 'Yes, every client receives access to a live 24/7 glassmorphic dashboard tracking every vital KPI in real-time with predictive AI insights.',
    },
    {
      q: 'Can you integrate with our existing CRM?',
      a: 'Our technical team specializes in seamless API integrations with all major enterprise platforms including Salesforce, HubSpot, and custom internal systems.',
    },
    {
      q: 'How do you measure project success?',
      a: 'Success is measured through pre-defined North Star metrics: typically a blend of net revenue growth, brand sentiment index, and customer acquisition cost reduction.',
    },
  ];

  const handleToggle = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-section-padding-y px-8" id="faq">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8 }}
          className="section-header text-center mb-20 flex flex-col items-center"
        >
          <span className="font-mono text-xs text-primary mb-3">// RECURRENT INQUIRIES</span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Common Inquiries</h2>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        </motion.div>
        
        {/* FAQ Accordion List */}
        <div className="space-y-6">
          {faqItems.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.5, delay: idx * 0.05, type: 'spring', damping: 20 }}
                className="faq-card glass-card rounded-xl overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => handleToggle(idx)}
                  className="faq-header w-full px-8 py-6 text-left flex justify-between items-center group cursor-pointer"
                >
                  <span className="font-syne text-base md:text-lg font-bold text-white group-hover:text-primary transition-colors duration-300">
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="text-primary shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6 text-on-surface-variant text-sm md:text-base leading-relaxed border-t border-white/5 pt-4">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
