import React from 'react';
import { ShieldCheck, Store, Compass, CheckCircle2 } from 'lucide-react';
 
export default function TrustBar() {
  const trustItems = [
    {
      icon: <ShieldCheck className="h-5 w-5 text-amber-500" />,
      title: "U.S.-Based Registered LLC",
      desc: "Incorporated and operating in Florida"
    },
    {
      icon: <Store className="h-5 w-5 text-cyan-400" />,
      title: "Walmart Marketplace Seller",
      desc: "Vetted and authorized professional storefront operator"
    },
    {
      icon: <Compass className="h-5 w-5 text-amber-500" />,
      title: "Distribution & Wholesale Focus",
      desc: "Optimized logistics and business partner network"
    },
    {
      icon: <CheckCircle2 className="h-5 w-5 text-cyan-400" />,
      title: "Professional Operations",
      desc: "Rigorous standards for order handling and inventory"
    }
  ];
 
  return (
    <div className="relative bg-slate-950/40 backdrop-blur-md border-y border-slate-900/80 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-slate-800/50 py-6 md:py-8">
          {trustItems.map((item, index) => (
            <div 
              key={index} 
              className={`flex items-start gap-4 p-4 lg:px-6 xl:px-8 transition-transform duration-300 hover:translate-y-[-2px]`}
            >
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 tracking-wide font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
