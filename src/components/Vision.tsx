import React from 'react';
import { Target, Compass, Sparkles, MoveRight } from 'lucide-react';

export default function Vision() {
  return (
    <section id="vision" className="py-24 bg-white relative overflow-hidden border-b border-slate-200">
      {/* Visual highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 md:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 shadow-2xl text-center lg:text-left relative overflow-hidden">
          
          <div className="absolute top-4 right-4 text-xs font-mono text-slate-500 hidden md:block select-none">
            VISION DEPLOYMENT // SYSTEM: GMS
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Title and Body text (cols: 7) */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-slate-950 text-amber-400 border border-amber-500/30 mb-6 font-bold">
                <Sparkles className="h-3 w-3 text-amber-500" />
                <span>The Roadmap Ahead</span>
              </span>

              <h3 className="text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight mb-6">
                Our Vision
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                Technology GMS LLC continues to aggressively expand its marketplace footprint while solidifying high-trust supplier dynamics and introducing enterprise-level wholesale initiatives.
              </p>

              <p className="text-slate-300 text-sm leading-relaxed font-sans">
                Our strategic mission is to engineer high-velocity, reliable distribution streams supercharged by state-of-the-art catalog integration, continuous process optimization, and exceptional partner alignment. We don't just trade — we scale operations for the long-term, digital global commerce workspace.
              </p>
            </div>

            {/* Dashboard / Graphical Vision Highlights (cols: 5) */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-[#090d16] border border-slate-800 space-y-6 text-left">
                
                {/* Milestone 1 */}
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-blue-950/80 border border-blue-900/40 flex items-center justify-center text-blue-400 shrink-0 font-mono text-xs font-bold">
                    01
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-wider uppercase text-slate-200 font-bold">
                      Automation Expansion
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 font-sans">Deploying multi-node tracking routers to synchronize fulfillment schedules.</p>
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-amber-950/80 border border-amber-900/40 flex items-center justify-center text-amber-400 shrink-0 font-mono text-xs font-bold">
                    02
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-wider uppercase text-slate-200 font-bold">
                      Brand Incubator Programs
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 font-sans">Expanding authorized exclusive agency representations on marketplace networks.</p>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 font-mono text-xs font-bold">
                    03
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-wider uppercase text-slate-200 font-bold">
                      Direct Wholesale Channels
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 font-sans">Integrating container-level bulk distribution capabilities for global product lanes.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
