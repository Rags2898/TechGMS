import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Operations from './components/Operations';
import WhyChooseUs from './components/WhyChooseUs';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cosmic-wave font-sans text-slate-100 overflow-x-hidden selection:bg-cyan-500/20 selection:text-white">
      {/* Dynamic Sticky Header */}
      <Header />

      {/* Main Single-page Layout Blocks */}
      <main>
        {/* Section 1: Hero Container */}
        <Hero />

        {/* Section 2: Trust & Credibility Bar Divider */}
        <TrustBar />

        {/* Section 3: Detailed Corporate Background Formats */}
        <About />

        {/* Section 4: Deep-dive operations info */}
        <Operations />

        {/* Section 5: Trust factors and key highlights */}
        <WhyChooseUs />

        {/* Section 6: Future expansions & timeline projections */}
        <Vision />

        {/* Section 7: Premium platinum contact info panel (Zero input forms) */}
        <Contact />
      </main>

      {/* Section 8: Final disclosure links and address block */}
      <Footer />
    </div>
  );
}
