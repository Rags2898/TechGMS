import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, TrendingUp, Store, ShoppingBag, Zap } from 'lucide-react';
import Logo from './Logo';

export default function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-transparent border-b border-slate-900/60"
    >
      {/* High-Tech Tech Grid Accents */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Custom hand-painted style fluid waves overlay (SVGs) matching the uploaded reference image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none opacity-40">
        {/* Dynamic Swirling Yellow Fluid Layer */}
        <svg className="absolute top-1/4 left-0 w-full h-[600px] blur-[3px]" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M-40,180 C280,60 550,520 950,140 C1180,30 1320,160 1480,100 L1480,600 L-40,600 Z" 
            fill="url(#yellowWaveGrad)" 
          />
          <defs>
            <linearGradient id="yellowWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
              <stop offset="45%" stopColor="#eab308" stopOpacity="0.25" />
              <stop offset="85%" stopColor="#b45309" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Dynamic Swirling Electric Teal/Blue Fluid Layer */}
        <svg className="absolute top-[35%] left-0 w-full h-[600px] blur-[2px]" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M-40,280 C360,145 650,530 1050,180 C1220,60 1350,240 1480,150 L1480,600 L-40,600 Z" 
            fill="url(#cyanWaveGrad)" 
          />
          <defs>
            <linearGradient id="cyanWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.25" />
              <stop offset="80%" stopColor="#1d4ed8" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Laser Glow Lines */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />
 

 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline and Copy (cols: 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-center lg:self-start bg-cyan-950/40 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase text-cyan-400 border border-cyan-500/30 mb-6"
            >
              <TrendingUp className="h-3 w-3 text-cyan-400 animate-pulse" />
              <span>Growing &amp; Scaling in E-Commerce</span>
            </motion.div>
 
            {/* Custom display typography headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.1] mb-6"
            >
              Professional Marketplace <br className="hidden sm:inline" />
              <span className="text-cyan-400 font-extrabold filter drop-shadow-[0_0_12px_rgba(6,182,212,0.35)]">Reseller &amp; Distribution</span> Solutions
            </motion.h1>
 
            {/* Detailed Subheading emphasizing growth & ecommerce stability */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 font-sans"
            >
              Technology GMS LLC is a premier, U.S.-based enterprise specializing in marketplace resale operations through <span className="text-amber-400 font-semibold">Walmart Marketplace</span>. We integrate dynamic inventory solutions and robust distribution models to foster long-term, high-growth wholesale and supplier relationships.
            </motion.p>
 
            {/* Premium CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto px-8 py-4 rounded-md bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-cyan-950/40 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              
              <button
                onClick={scrollToAbout}
                className="w-full sm:w-auto px-8 py-4 rounded-md border border-slate-800 hover:border-amber-400 bg-slate-900/40 hover:bg-slate-900/80 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 cursor-pointer active:scale-95"
              >
                Our Operations
              </button>
            </motion.div>
 
            {/* Statistics/Growth Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">100%</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">U.S. Operations</div>
              </div>
              <div className="border-x border-slate-800/80 px-4">
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-cyan-400">Scaling</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">Growth Curve</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">24/7</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">Seller Coverage</div>
              </div>
            </motion.div>
 
          </div>
 
          {/* Majestic Brand Showcase Logo Panel (cols: 5) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-center justify-center py-6 relative"
          >
            {/* Elegant Ambient Backlight Glow to integrate the logo into the page background */}
            <div className="absolute w-[450px] h-[450px] sm:w-[550px] sm:h-[550px] bg-gradient-to-tr from-cyan-500/15 via-amber-500/10 to-transparent blur-[120px] rounded-full -z-10 animate-pulse" />

            {/* Faint Cybernetic Rotating Rings */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-[0.4]">
              <div className="w-[480px] h-[480px] sm:w-[580px] sm:h-[580px] md:w-[720px] md:h-[720px] rounded-full border border-dashed border-cyan-500/15 animate-[spin_160s_linear_infinite]" />
              <div className="absolute w-[380px] h-[380px] sm:w-[460px] sm:h-[460px] md:w-[580px] md:h-[580px] rounded-full border border-double border-amber-500/10 animate-[spin_100s_linear_infinite_reverse]" />
            </div>

            {/* Seamless Visual Blend: Immersive Floating Brand Logo */}
            <div className="animate-float py-6 flex items-center justify-center transform-gpu transition-all duration-1000 filter drop-shadow-[0_0_80px_rgba(234,179,8,0.4)] drop-shadow-[0_0_35px_rgba(6,182,212,0.2)]">
              <Logo size="xxxl" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
