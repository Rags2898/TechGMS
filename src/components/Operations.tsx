import React from 'react';
import { Store, Handshake, BarChart3, ShieldAlert, Award, ChevronRight } from 'lucide-react';
 
export default function Operations() {
  const operations = [
    {
      icon: <Store className="h-6 w-6 text-cyan-400" />,
      title: "Walmart Marketplace",
      badge: "Retail Operations",
      desc: "Delivering reliable, flawless e-commerce operations on Walmart's premium domestic platform. We prioritize top-tier merchant performance, accurate seller ratings, and reliable consumer alignment.",
      details: ["High-accuracy fulfillment", "Verified customer care tracking", "Authorized price alignments", "Continuous catalog optimization"]
    },
    {
      icon: <Handshake className="h-6 w-6 text-amber-500" />,
      title: "Supplier Partnerships",
      badge: "Supply Chain",
      desc: "Establishing structured relationships with top-tier product distributors, brands, and certified manufacturers. We focus on transparent purchasing agreements and authorized brand representations.",
      details: ["Vetted distributor networks", "Strict MAP policy compliance", "Honorable purchasing contracts", "Authorized dealer channels"]
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-cyan-400" />,
      title: "Wholesale & Channel Scaling",
      badge: "Growth Engine",
      desc: "Targeting future-oriented, scalable wholesale channels. We leverage data-backed analytics to invest in high-demand consumer categories, laying the operational foundation for upcoming Amazon Marketplace scaling.",
      details: ["Market demand forecasting", "Amazon platform alignment", "Scalable inventory systems", "High-velocity category entry"]
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-cyan-400" />,
      title: "Professional Standards",
      badge: "Corporate Creed",
      desc: "Guaranteeing absolute compliance, rapid communication patterns, and stable business relations. Technology GMS LLC runs on standardized workflows, ensuring every partner gets pristine service.",
      details: ["Rapid business response time", "Automated tracking integrations", "Robust risk-mitigation protocols", "Fully licensed Florida operations"]
    }
  ];
 
  return (
    <section id="operations" className="py-24 bg-transparent border-y border-slate-900/60 relative overflow-hidden">
      {/* Background graphic grid and laser lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(6,182,212,0.015),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 font-bold mb-3">
            What We Do
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Marketplace &amp; Distribution Operations
          </h3>
          <p className="text-sm text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed font-sans">
            By merging technology-focused inventory control with strategic distribution networks, we build scalable assets designed to move volume while maintaining brand reputation.
          </p>
        </div>
 
        {/* 2x2 Bento Operations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {operations.map((op, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-slate-950/40 border border-slate-900 backdrop-blur-md hover:border-amber-500/40 hover:bg-slate-900/20 transition-all duration-300 hover:shadow-2xl hover:translate-y-[-4px] flex flex-col justify-between"
            >
              <div>
                {/* Header of Block */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-800/80">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 shadow-sm group-hover:bg-slate-800/80 transition-colors shrink-0">
                    {op.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold px-3 py-1 bg-cyan-950/35 border border-cyan-800/30 rounded-full">
                    {op.badge}
                  </span>
                </div>
 
                {/* Info Text */}
                <h4 className="text-xl font-extrabold font-display text-white tracking-tight mt-6 group-hover:text-cyan-400 transition-colors">
                  {op.title}
                </h4>
                
                <p className="text-xs text-slate-400 mt-3 leading-relaxed font-sans">
                  {op.desc}
                </p>
 
                {/* Sub lists with custom gold arrows */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-6">
                  {op.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <ChevronRight className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
 
              {/* Secure system integrity verification badge */}
              <div className="flex items-center gap-2 mt-8 pt-4 border-t border-slate-805/60 text-[10px] font-mono text-slate-400">
                <Award className="h-3.5 w-3.5 text-amber-500" />
                <span>Verified GOS Operation Protocol</span>
              </div>
 
            </div>
          ))}
        </div>
 
      </div>
    </section>
  );
}
