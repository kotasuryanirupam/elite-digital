import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveBackground from './components/InteractiveBackground';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary-container/30">
      {/* Background Interactive Nodes Canvas */}
      <InteractiveBackground />

      {/* Smooth Spring Custom Cursor */}
      <CustomCursor />

      {/* Ambient Glow Orbs */}
      <div className="glow-orb top-[-10%] left-[-10%]" />
      <div className="glow-orb-secondary top-[40%] right-[-10%]" />
      <div className="glow-orb top-[80%] left-[-20%]" />

      {/* Nav bar */}
      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* Capabilities Section */}
        <Capabilities />

        {/* Portfolio Bento grid Section */}
        <Portfolio />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
