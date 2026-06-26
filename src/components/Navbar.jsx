import React from 'react';
import Magnetic from './Magnetic';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/30 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-8 h-24">
        <a 
          className="font-syne text-xl tracking-widest text-on-surface font-extrabold uppercase relative group cursor-pointer" 
          href="#"
        >
          ELITE<span className="text-primary">DIGITAL</span>
          <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
        </a>
        
        <div className="hidden md:flex gap-10 items-center">
          <a className="font-mono text-xs text-on-surface-variant hover:text-white transition-all duration-300 relative py-1 group" href="#services">
            // SERVICES
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a className="font-mono text-xs text-on-surface-variant hover:text-white transition-all duration-300 relative py-1 group" href="#work">
            // WORK
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a className="font-mono text-xs text-on-surface-variant hover:text-white transition-all duration-300 relative py-1 group" href="#testimonials">
            // TESTIMONIALS
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a className="font-mono text-xs text-on-surface-variant hover:text-white transition-all duration-300 relative py-1 group" href="#pricing">
            // PRICING
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a className="font-mono text-xs text-on-surface-variant hover:text-white transition-all duration-300 relative py-1 group" href="#faq">
            // FAQ
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        <Magnetic>
          <button className="shimmer-btn relative overflow-hidden bg-primary-container text-on-primary-container hover:text-white px-8 py-3.5 rounded-full font-mono text-[11px] font-semibold tracking-wider transition-all duration-300 hover:shadow-[0_0_30px_var(--primary-glow)]">
            <span className="relative z-10">INITIALIZE DEPLOYMENT</span>
          </button>
        </Magnetic>
      </div>
    </nav>
  );
}
