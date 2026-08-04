import React from 'react';
import { Phone, PhoneCall, MapPin, Building2, Mail, Clock, ShieldCheck, ExternalLink } from 'lucide-react';
 
export default function Contact() {
  const contactInfo = {
    company: "Technology GMS LLC",
    address: "6030 NW 99th AVE Ste 414",
    cityStateZip: "Doral, FL 33178",
    mainPhone: "+1 (786) 382-9937",
    officePhone: "+1 (786) 518-3877",
    emails: [
      "technologygsm2025@gmail.com",
      "sales@technologygsm2025.com"
    ],
    hours: "Monday - Friday: 9:00 AM - 5:00 PM EST",
    entityId: "Florida LLC Registration Verified"
  };
 
  return (
    <section id="contact" className="py-24 bg-transparent relative overflow-hidden border-b border-slate-900/60 font-sans">
      {/* Visual lighting grids */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-amber-400/5 blur-[100px] rounded-full pointer-events-none" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 font-bold mb-3">
            Secure Partnership
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Connect With Our Acquisition Team
          </h3>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed font-sans">
            We are actively expanding our supplier base and wholesale networks. Contact our operations desk in Florida directly through authorized channels below.
          </p>
        </div>
 
        {/* Core Layout - Side-by-Side Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Main Information Card (cols: 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Elegant Translucent Card with Gold outlines */}
            <div className="p-8 md:p-10 rounded-2xl bg-slate-950/45 backdrop-blur-md text-white shadow-2xl relative overflow-hidden border border-slate-900 hover:border-amber-400 transition-colors duration-500 flex flex-col justify-between h-full glow-gold">
              
              {/* Internal Metallic Details */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-900/10 rounded-bl-full pointer-events-none" />
              
              {/* Card Header */}
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-400 tracking-wider uppercase font-bold">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" />
                  <span>Authorized Supplier Line</span>
                </div>
 
                <h4 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white mt-3">
                  {contactInfo.company}
                </h4>
 
                {/* Major Gold Accent Divider */}
                <div className="h-[2.5px] w-20 bg-gradient-to-r from-amber-500 to-amber-400 mt-4 rounded" />
              </div>
 
              {/* Direct Communication Channels with Electric Blue Icons and Dialers */}
              <div className="space-y-6 my-8">
                
                {/* Main Phone Row */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-cyan-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold block">
                      Main Operations
                    </span>
                    <a 
                      href={`tel:${contactInfo.mainPhone.replace(/[^+\d]/g, '')}`}
                      className="text-lg font-bold font-display text-white hover:text-cyan-400 transition-colors inline-flex items-center gap-1.5 mt-0.5"
                    >
                      <span>{contactInfo.mainPhone}</span>
                      <PhoneCall className="h-3.5 w-3.5 text-cyan-400 opacity-80" />
                    </a>
                  </div>
                </div>
 
                {/* Office Phone Row */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-cyan-400 shrink-0">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold block">
                      Administrative Office
                    </span>
                    <a 
                      href={`tel:${contactInfo.officePhone.replace(/[^+\d]/g, '')}`}
                      className="text-lg font-bold font-display text-white hover:text-cyan-400 transition-colors inline-flex items-center gap-1.5 mt-0.5"
                    >
                      <span>{contactInfo.officePhone}</span>
                      <PhoneCall className="h-3.5 w-3.5 text-cyan-400 opacity-80" />
                    </a>
                  </div>
                </div>
 
                {/* Email Contact Row */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-cyan-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold block">
                      General Partnerships Email
                    </span>
                    {contactInfo.emails.map((email) => (
                      <a 
                        key={email}
                        href={`mailto:${email}`}
                        className="text-base font-bold font-display text-white hover:text-cyan-400 transition-colors block mt-0.5"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
 
              </div>
 
              {/* Gold Divider Line between numbers and hours */}
              <div className="h-[1px] w-full bg-slate-800 mt-2 mb-4" />
 
              {/* Hours of Operation Info & Stamp */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span>{contactInfo.hours}</span>
                </div>
                <div className="px-3 py-1 bg-slate-900/40 text-slate-300 font-mono tracking-wider rounded text-[10px] border border-slate-800">
                  EST Corporate Zone
                </div>
              </div>
 
            </div>
 
          </div>
 
          {/* Map and Logistics Card (cols: 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            
            {/* Logistic Base Card - Dark Slate Steel Background */}
            <div className="p-8 rounded-2xl bg-slate-950/45 backdrop-blur-md border border-slate-900 flex flex-col justify-between h-full hover:border-amber-400 transition-colors shadow-xl">
              
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block mb-1">
                  Distribution Hub
                </span>
                
                <h4 className="text-lg font-bold font-display text-white tracking-wide">
                  Corporate HQ Address
                </h4>
                
                {/* Micro Gold Line */}
                <div className="h-[1px] w-12 bg-amber-400 my-3" />
 
                {/* Map Pins */}
                <div className="flex items-start gap-3 mt-4 text-slate-300">
                  <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="font-sans text-sm">
                    <p className="font-semibold text-white">{contactInfo.address}</p>
                    <p className="text-slate-400 mt-1">{contactInfo.cityStateZip}</p>
                  </div>
                </div>
 
                {/* Simulated high-fidelity schematic layout of the hub location */}
                <div className="relative border border-slate-800 rounded-lg bg-[#090d16] mt-6 overflow-hidden h-40 flex items-center justify-center">
                  
                  {/* Decorative grid pattern */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px]" />
                  
                  {/* Abstract route tracking diagram */}
                  <svg className="absolute inset-0 w-full h-full text-zinc-900" xmlns="http://www.w3.org/2000/svg">
                    {/* Path representing NW 99th Ave */}
                    <path d="M 50,-10 L 50,200" stroke="#1e293b" strokeWidth="6" strokeDasharray="3 3"/>
                    {/* Path representing NW 58th St */}
                    <path d="M -10,120 L 300,120" stroke="#1e293b" strokeWidth="8"/>
                    {/* Diagonal connector */}
                    <path d="M 50,120 C 120,120 180,60 180,10" stroke="#06b6d4" strokeWidth="2" strokeOpacity="0.3" fill="none"/>
                    {/* Pulse coordinates */}
                    <circle cx="180" cy="40" r="16" fill="#06b6d4" fillOpacity="0.05" className="animate-pulse"/>
                    <circle cx="180" cy="40" r="6" fill="#06b6d4" />
                    <circle cx="50" cy="120" r="4" fill="#f59e0b" />
                  </svg>
 
                  {/* High Tech coordinates overlays */}
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-slate-950/80 border border-slate-850/80 text-[9px] font-mono text-slate-400 rounded">
                    LAT: 25.8291° N
                  </div>
                  <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-slate-950/80 border border-slate-850/80 text-[9px] font-mono text-slate-400 rounded">
                    LNG: 80.3582° W
                  </div>
                  
                  <div className="relative text-center px-4">
                    <span className="inline-block px-2.5 py-1 text-[9px] font-mono uppercase bg-slate-950 text-amber-400 border border-amber-500/30 rounded shadow">
                      Doral Logistics District
                    </span>
                    <p className="text-[11px] text-slate-400 mt-2">Doral Corporate Center IV</p>
                  </div>
 
                </div>
              </div>
 
              {/* Navigation help button */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>FL LLC Entity: Active</span>
                <span className="text-cyan-400 flex items-center gap-1">
                  <span>Doral Hub</span>
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
 
            </div>
 
          </div>
 
        </div>
 
      </div>
    </section>
  );
}
