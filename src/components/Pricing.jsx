import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      title: '// BASIC ENGINE',
      monthlyPrice: 5000,
      annualPrice: 4000,
      desc: 'Essential digital presence and foundational narrative alignment.',
      features: ['Core Brand Strategy', 'Responsive Web Layout', 'Performance Campaigns'],
      btnText: 'DEPLOY BASIC',
      accent: false,
    },
    {
      title: '// STRIKING PERFORMANCE',
      monthlyPrice: 12000,
      annualPrice: 9600,
      desc: 'Comprehensive growth engine designed for scaling enterprises.',
      features: [
        'Complete Brand Ecosystem',
        'Interactive Design System',
        'Custom Data Dashboard',
        'Staged Neural ROI Tracking',
      ],
      btnText: 'DEPLOY PERFORM',
      accent: true,
    },
    {
      title: '// DOMINANCE LAYER',
      priceText: 'CUSTOM',
      periodText: 'structured engagement',
      desc: 'Tailor-made solutions and white-glove support for market dominance.',
      features: [
        'Custom API Core Integration',
        'Global Deployment Control',
        'Full 24/7 Strategy Council',
        'Unlimited Iterations',
      ],
      btnText: 'ENGAGE PARTNERS',
      accent: false,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.94, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 80 },
    },
  };

  return (
    <section className="relative py-section-padding-y px-8 bg-surface-container-low/30 border-t border-b border-white/5" id="pricing">
      <div className="max-w-container-max mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8 }}
          className="section-header text-center mb-16 flex flex-col items-center"
        >
          <span className="font-mono text-xs text-primary mb-3">// INVESTMENT TIERS</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Ascent Packages</h2>
          <p className="font-outfit text-on-surface-variant text-base md:text-lg max-w-xl mb-8">
            Select the caliber of digital intervention required for your scale.
          </p>

          {/* Custom Switcher */}
          <div className="inline-flex items-center gap-4 bg-white/[0.02] border border-white/5 rounded-full p-1.5 backdrop-blur-md">
            <span className={`font-mono text-[10px] tracking-widest px-4 transition-colors duration-300 ${!isAnnual ? 'text-white' : 'text-on-surface-variant'}`}>MONTHLY</span>
            
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                className="sr-only" 
                type="checkbox"
                checked={isAnnual}
                onChange={() => setIsAnnual(!isAnnual)}
              />
              <div className="w-14 h-7 bg-white/10 rounded-full transition-colors duration-300 relative">
                <motion.div 
                  layout
                  className={`absolute top-1 left-1 rounded-full h-5 w-5 ${isAnnual ? 'bg-accent' : 'bg-primary'}`}
                  style={{ x: isAnnual ? 28 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </div>
            </label>
            
            <span className={`font-mono text-[10px] tracking-widest px-4 transition-colors duration-300 ${isAnnual ? 'text-accent' : 'text-on-surface-variant'}`}>
              ANNUAL (Save 20%)
            </span>
          </div>
        </motion.div>
        
        {/* Pricing Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              className={`pricing-card glass-card p-10 rounded-xl flex flex-col justify-between h-full border-white/5 relative ${
                plan.accent ? 'border-primary/30 bg-primary/[0.02]' : ''
              }`}
            >
              {plan.accent && (
                <div className="absolute top-0 right-0 bg-primary text-white px-5 py-1.5 rounded-bl-xl font-mono text-[8px] tracking-widest">
                  MOST POPULAR
                </div>
              )}
              
              <div>
                <span className={`font-mono text-[9px] tracking-widest uppercase block mb-6 ${plan.accent ? 'text-primary' : 'text-on-surface-variant'}`}>
                  {plan.title}
                </span>
                
                {plan.priceText ? (
                  <h3 className="text-4xl md:text-5xl font-extrabold mb-2 text-white">
                    {plan.priceText}
                  </h3>
                ) : (
                  <div className="h-14 mb-2 overflow-hidden flex items-baseline">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={isAnnual ? 'annual' : 'monthly'}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-4xl md:text-5xl font-extrabold text-white"
                      >
                        ${isAnnual ? plan.annualPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                )}

                <p className="font-mono text-[10px] text-on-surface-variant mb-6">
                  {plan.priceText ? plan.periodText : (isAnnual ? '/mo, billed annually' : '/mo')}
                </p>

                <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
                  {plan.desc}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-on-surface">
                      <CheckCircle className={`w-4 h-4 shrink-0 ${plan.accent ? 'text-accent' : 'text-primary'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="magnetic-wrap w-full mt-auto">
                <Magnetic>
                  <button 
                    className={`w-full py-4 rounded-xl border border-white/10 hover:border-primary hover:text-primary transition-all duration-300 font-mono text-[10px] tracking-widest ${
                      plan.accent 
                        ? 'bg-primary text-white hover:bg-white hover:text-black hover:border-white shadow-[0_0_20px_var(--primary-glow)]' 
                        : 'bg-transparent text-on-surface'
                    }`}
                  >
                    {plan.btnText}
                  </button>
                </Magnetic>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
