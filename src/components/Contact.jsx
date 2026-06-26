import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Loader2, Check } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API transmission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset after success view
      setTimeout(() => {
        setStatus('idle');
      }, 4000);
    }, 1800);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="relative py-section-padding-y px-8" id="contact">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, type: 'spring', damping: 20 }}
          className="glass-card rounded-xl p-12 md:p-20 flex flex-col md:flex-row gap-16 relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          {/* Details Column */}
          <div className="md:w-1/2 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs text-primary mb-3">// TRANSMIT COMMUNICATIONS</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-white">Initiate Your Ascent</h2>
              <p className="font-outfit text-on-surface-variant text-base md:text-lg mb-10 leading-relaxed">
                Reach out to our strategy architects to begin defining your new digital trajectory.
              </p>
            </motion.div>
            
            <div className="space-y-6">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full border border-white/5 bg-white/[0.01] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-mono text-sm tracking-wide text-on-surface">strategic@elitedigital.agency</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full border border-white/5 bg-white/[0.01] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-mono text-sm tracking-wide text-on-surface">Silicon Valley &bull; New York &bull; London</span>
              </motion.div>
            </div>
          </div>
          
          {/* Form Column */}
          <div className="md:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-[9px] tracking-widest mb-2.5 block text-on-surface-variant uppercase">
                  FULL NAME
                </label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-primary focus:ring-0 focus:outline-none focus:bg-white/[0.04] transition-all text-white placeholder-white/20 shadow-inner" 
                  required
                  disabled={status !== 'idle'}
                />
              </div>
              
              <div>
                <label className="font-mono text-[9px] tracking-widest mb-2.5 block text-on-surface-variant uppercase">
                  EMAIL ADDRESS
                </label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-primary focus:ring-0 focus:outline-none focus:bg-white/[0.04] transition-all text-white placeholder-white/20 shadow-inner" 
                  required
                  disabled={status !== 'idle'}
                />
              </div>
              
              <div>
                <label className="font-mono text-[9px] tracking-widest mb-2.5 block text-on-surface-variant uppercase">
                  MESSAGE
                </label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your vision..." 
                  rows="5" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-primary focus:ring-0 focus:outline-none focus:bg-white/[0.04] transition-all text-white placeholder-white/20 shadow-inner" 
                  required
                  disabled={status !== 'idle'}
                ></textarea>
              </div>
              
              <div className="w-full">
                <Magnetic>
                  <button 
                    type="submit"
                    disabled={status !== 'idle'}
                    className={`w-full py-5 rounded-xl font-mono text-xs font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                      status === 'success'
                        ? 'bg-accent text-black shadow-[0_0_35px_rgba(0,255,204,0.4)]'
                        : 'bg-primary-container text-on-primary-container hover:bg-white hover:text-black hover:shadow-[0_0_35px_var(--primary-glow)]'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {status === 'idle' && (
                        <motion.span
                          key="send"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          SEND INQUIRY
                        </motion.span>
                      )}
                      {status === 'submitting' && (
                        <motion.span
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Loader2 className="w-4 h-4 animate-spin" />
                          TRANSMITTING...
                        </motion.span>
                      )}
                      {status === 'success' && (
                        <motion.span
                          key="success"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          className="flex items-center gap-1.5"
                        >
                          <Check className="w-4 h-4" />
                          TRANSMISSION RECEIVED
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </Magnetic>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
