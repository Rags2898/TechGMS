import React from 'react';
import Logo from './Logo';
import { ShieldAlert, Award, ChevronUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#030712] text-slate-400 text-xs border-t border-slate-900/60 py-16 relative font-sans">
      
      {/* Scroll to top button */}
      <button 
        onClick={handleScrollToTop}
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950 border border-slate-900 text-amber-500 hover:text-cyan-400 transition-all hover:scale-105 cursor-pointer shadow-lg"
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-4 w-4" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Logo brand and abstract (col-span: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-4">
              <Logo iconOnly={true} size="sm" />
              <span className="text-sm font-bold tracking-wider text-white uppercase font-display">
                Technology GMS LLC
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed font-sans">
              Professional marketplace resale and distribution company operating on Walmart Marketplace with high-standard logistics and scalable sourcing workflows.
            </p>
          </div>

          {/* Quick links navigators (col-span: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left md:pl-12">
            <h4 className="text-white font-bold text-xs font-display uppercase tracking-wider mb-4">
              Corporate Office
            </h4>
            <div className="space-y-2 text-slate-300 font-sans">
              <p className="font-semibold text-slate-200">Technology GMS LLC</p>
              <p>6030 NW 99th AVE Ste 414</p>
              <p>Doral, FL 33178</p>
              <p className="pt-2 text-[11px] font-mono text-slate-400">Registered Florida LLC</p>
            </div>
          </div>

          {/* Communications & legal numbers (col-span: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-bold text-xs font-display uppercase tracking-wider mb-4">
              General Direct Lines
            </h4>
            <div className="space-y-2 text-slate-300 font-mono">
              <p>Main Phone: <a href="tel:+17863829937" className="text-cyan-400 hover:underline hover:text-cyan-300">+1 (786) 382-9937</a></p>
              <p>Office Phone: <a href="tel:+17865183877" className="text-cyan-400 hover:underline hover:text-cyan-300">+1 (786) 518-3877</a></p>
              <p>Email: <a href="mailto:technologygsm2025@gmail.com" className="text-cyan-400 hover:underline hover:text-cyan-300">technologygsm2025@gmail.com</a></p>
              <p>Sales: <a href="mailto:sales@technologygsm2025.com" className="text-cyan-400 hover:underline hover:text-cyan-300">sales@technologygsm2025.com</a></p>
            </div>
          </div>

        </div>

        {/* Legal disclosures and compliance notice */}
        <div className="border-t border-slate-905/60 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left font-sans text-slate-500">
            <p className="text-slate-500">
              &copy; {currentYear} <strong>Technology GMS LLC</strong>. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-slate-800">|</span>
            <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-500/80" />
              <span>Not affiliated with Walmart Inc. or Walmart platform parent LLCs directly.</span>
            </div>
          </div>

          {/* Standards verified */}
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-950/60 rounded border border-slate-900 text-[10px] font-mono text-slate-400">
            <Award className="h-4 w-4 text-amber-500" />
            <span>SECURE ENCRYPTION PORTAL</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
