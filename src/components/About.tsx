import React from 'react';
import { motion } from 'motion/react';
import { Network, TrendingUp, HeartHandshake, Database } from 'lucide-react';
 
export default function About() {
  const highlights = [
    {
      icon: <Network className="h-5 w-5 text-cyan-400" />,
      title: "Scalable Infrastructure",
      desc: "Engineered with integrated catalog automation and high-velocity order routers to handle extreme volume without friction."
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-amber-500" />,
      title: "Rapid Growth Trajectory",
      desc: "Aggressively expanding product selection and distribution channels while scaling operations in real time."
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-cyan-400" />,
      title: "Long-Term Ecommerce Commitment",
      desc: "Investing deeply in software systems and supplier alignment built for multi-year sustainable operations."
    }
  ];
 
  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden border-b border-slate-900/60">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Showcase (cols: 5) - Bold Corporate Dark Slate Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative p-7 rounded-2xl bg-slate-950/65 border border-slate-800 shadow-2xl backdrop-blur-md overflow-hidden">
              
              <div className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-amber-500 to-amber-400 rounded text-[10px] uppercase font-mono tracking-wider text-slate-950 font-bold shadow-md">
                Est. Florida, USA
              </div>
 
              <h4 className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-2 flex items-center gap-1.5 font-bold">
                <Database className="h-3.5 w-3.5" />
                <span>Evolution Matrix</span>
              </h4>
              <p className="text-[11px] text-slate-400 mb-6 font-sans">
                The progressive growth pathway and corporate roadmap of Technology GMS LLC.
              </p>
 
              {/* Graphical Timeline/Growth Visualization: Evolution Matrix */}
              <div className="space-y-6 relative ml-1">
                {/* Connecting glowing vector path */}
                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-cyan-500/30 to-slate-900" />

                {/* Milestone 1: Local Retail */}
                <div className="relative flex gap-4">
                  <div className="relative z-10 p-2.5 bg-slate-950/90 rounded-xl border border-slate-800 text-slate-400 shrink-0">
                    <Network className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800 uppercase font-bold">Stage 1</span>
                      <span className="text-[9px] font-mono text-slate-500 uppercase">Foundational Phase</span>
                    </div>
                    <h5 className="text-sm font-semibold text-white font-display mt-1">Local Retail Sourcing</h5>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      Began with targeted regional procurement, developing absolute procurement pipelines and inventory standards.
                    </p>
                  </div>
                </div>
 
                {/* Milestone 2: Walmart Marketplace */}
                <div className="relative flex gap-4">
                  <div className="relative z-10 p-2.5 bg-slate-950/90 rounded-xl border border-cyan-500/20 text-cyan-400 shrink-0">
                    <TrendingUp className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono bg-cyan-950/20 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-900/20 uppercase font-bold">Stage 2</span>
                      <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider font-bold">● Active Scaling</span>
                    </div>
                    <h5 className="text-sm font-semibold text-white font-display mt-1">Walmart Marketplace Alliance</h5>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      Our active flagship storefront. Servicing the national Walmart consumer base with certified retail catalogs and immaculate performance scores.
                    </p>
                  </div>
                </div>
 
                {/* Milestone 3: Amazon US Platform */}
                <div className="relative flex gap-4">
                  <div className="relative z-10 p-2.5 bg-slate-950/90 rounded-xl border border-slate-800 text-slate-400 shrink-0">
                    <HeartHandshake className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono bg-slate-900 text-amber-500/70 px-1.5 py-0.5 rounded border border-slate-800 uppercase font-bold">Stage 3</span>
                      <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest font-bold">Future Horizon</span>
                    </div>
                    <h5 className="text-sm font-semibold text-white font-display mt-1">Amazon Marketplace Integration</h5>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      Drafting integration frameworks and supplier logistics to introduce bulk distribution catalogs onto the Amazon US index.
                    </p>
                  </div>
                </div>
 
              </div>
 
              {/* Decorative background grid in the card */}
              <div className="mt-8 pt-4 border-t border-slate-800/60 flex justify-between items-center text-[11px] font-mono text-slate-400">
                <span>System status: Automated</span>
                <span>ID: GMS-MATRIX2026</span>
              </div>
 
            </div>
          </div>
 
          {/* Copy Description (cols: 7) */}
          <div className="lg:col-span-1" />
          <div className="lg:col-span-6 order-1 lg:order-2">
            
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 font-bold mb-3">
              Institutional Background
            </h2>
            
            <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-6 animate-pulse-subtle">
              About Technology GMS LLC
            </h3>
 
            <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
              Technology GMS LLC is a premium, Florida-based enterprise engineered around marketplace resale operations, robust supplier alignment, and high-performance distribution.
            </p>
 
            <p className="text-slate-300 text-sm leading-relaxed mb-8 font-sans">
              By deploying rigorous standard operating procedures on <span className="text-white font-bold">Walmart Marketplace</span>—with strategic blueprints actively in motion for upcoming sales channel expansion onto the <span className="text-amber-400 font-semibold">Amazon Marketplace</span> platform—the company ensures top-tier merchant performance, swift fulfillment pathways, and direct consumer compliance. We are heavily focused on building credible, mutually beneficial distributor partnerships to secure authorized channels and expand wholesale volume across multiple national platforms.
            </p>
 
            {/* Scale & Commitment Highlights Grid */}
            <div className="space-y-6">
              {highlights.map((high, i) => (
                <div key={i} className="flex gap-4 items-start p-4 rounded-xl border border-slate-800/80 hover:border-amber-500/40 bg-slate-900/35 backdrop-blur-sm shadow-sm transition-all duration-300">
                  <div className="p-2 bg-slate-950 rounded-lg shrink-0 border border-slate-800">
                    {high.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-wide text-white font-display">
                      {high.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                      {high.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
 
          </div>
 
        </div>
      </div>
    </section>
  );
}
