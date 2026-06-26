import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-white/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-8 py-12 gap-8">
        <div className="flex flex-col gap-3 items-center md:items-start">
          <span className="font-syne text-lg font-extrabold tracking-widest text-on-surface uppercase">
            ELITE<span className="text-primary">DIGITAL</span>
          </span>
          <span className="font-mono text-[8px] text-on-surface-variant tracking-widest">
            © {currentYear} ELITE DIGITAL. ALL RIGHTS RESERVED.
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8">
          <a className="font-mono text-[9px] text-on-surface-variant hover:text-white transition-colors duration-200" href="#">PRIVACY POLICY</a>
          <a className="font-mono text-[9px] text-on-surface-variant hover:text-white transition-colors duration-200" href="#">TERMS OF SERVICE</a>
          <a className="font-mono text-[9px] text-on-surface-variant hover:text-white transition-colors duration-200" href="#">COOKIES</a>
          <a className="font-mono text-[9px] text-on-surface-variant hover:text-white transition-colors duration-200" href="#">CAREERS</a>
          <a className="font-mono text-[9px] text-on-surface-variant hover:text-white transition-colors duration-200" href="#">CONTACT</a>
        </div>
      </div>
    </footer>
  );
}
