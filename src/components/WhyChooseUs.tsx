import React from 'react';
import { Flag, MessageSquare, ShieldCheck, Milestone, Waypoints, SearchIcon } from 'lucide-react';
 
export default function WhyChooseUs() {
  const points = [
    {
      icon: <Flag className="h-5 w-5 text-amber-500" />,
      title: "U.S.-Based Company",
      desc: "Operating legally and transparently as a registered Florida enterprise, bound by domestic statutes, compliance codes, and business laws."
    },
    {
      icon: <MessageSquare className="h-5 w-5 text-cyan-400" />,
      title: "Professional Communication",
      desc: "No long response delays. We maintain professional communication channels for brands, distributors, and partners at all operational heights."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-amber-500" />,
      title: "Walmart Marketplace Operations",
      desc: "Certified, high-performing storefront seller strictly compliant with Walmart's high-standard merchant expectations."
    },
    {
      icon: <Milestone className="h-5 w-5 text-cyan-400" />,
      title: "Long-Term Business Mindset",
      desc: "Our model is built for sustainable growth. We build deep partnerships rather than engaging in short-term arbitrage or transaction loops."
    },
    {
      icon: <Waypoints className="h-5 w-5 text-amber-500" />,
      title: "Scalable Growth Vision",
      desc: "Backed by optimized technology systems, we are designed to easily scale up product selections and double down on volume."
    },
    {
      icon: <SearchIcon className="h-5 w-5 text-cyan-400" />,
      title: "Reliable Sourcing Approach",
      desc: "We buy authorized products via certified domestic wholesale lanes, fully honoring manufacturer policies and brand guidelines."
    }
  ];
 
  return (
    <section id="why-us" className="py-24 bg-transparent relative overflow-hidden text-slate-100 border-b border-slate-900/60 font-sans">
      {/* Decorative background laser glow */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 font-bold mb-3">
            Core Competence
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Why Capital and Brands Align With Us
          </h3>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed font-sans">
            We operate at the intersection of marketplace intelligence and professional wholesale distribution. Explore our key operational advantages.
          </p>
        </div>
 
        {/* 3x2 Grid points */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl bg-slate-950/45 border border-slate-900 backdrop-blur-md text-white hover:border-amber-500/40 hover:bg-slate-900/20 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="p-2.5 bg-slate-900 rounded-lg inline-flex items-center justify-center border border-slate-800">
                  {point.icon}
                </div>
                
                <h4 className="text-base font-bold font-display text-white tracking-wide mt-5">
                  {point.title}
                </h4>
                
                <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed">
                  {point.desc}
                </p>
              </div>
 
              {/* Bullet divider decoration */}
              <div className="h-1 w-8 bg-gradient-to-r from-amber-500 to-transparent rounded mt-6 opacity-60" />
            </div>
          ))}
        </div>
 
      </div>
    </section>
  );
}
