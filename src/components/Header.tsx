import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of footer/header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const navLinks = [
    { title: 'Home', id: 'hero' },
    { title: 'About GMS', id: 'about' },
    { title: 'Operations', id: 'operations' },
    { title: 'Why Choose Us', id: 'why-us' },
    { title: 'Our Vision', id: 'vision' },
    { title: 'Contact', id: 'contact' },
  ];

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 shadow-xl'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo Header Link */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Small icon version of logo */}
            <Logo iconOnly={true} size="sm" className="group-hover:scale-105 transition-transform" />
            
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.2em] font-display text-white">
                TECHNOLOGY GMS
              </span>
              <span className="text-[9px] text-slate-400 tracking-[0.3em] uppercase -mt-0.5">
                Marketplace Reseller
              </span>
            </div>
          </div>
 
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-[13px] font-bold tracking-wider text-slate-300 hover:text-cyan-400 transition-colors uppercase font-display cursor-pointer"
              >
                {link.title}
              </button>
            ))}
          </nav>
 
          {/* CTA & Trust Flags */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-amber-950/30 px-3 py-1.5 rounded-full border border-amber-500/20">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
              <span>Florida LLC</span>
            </div>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2 text-[12px] font-bold tracking-wider uppercase rounded-md bg-gradient-to-r from-cyan-600 to-amber-500 hover:brightness-110 text-white shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer active:scale-95"
            >
              Contact Us
            </button>
          </div>
 
          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => scrollToSection('contact')}
              className="p-2 rounded-md bg-slate-900/60 border border-slate-800 text-cyan-400 active:scale-95 cursor-pointer"
              aria-label="Contact directly"
            >
              <Phone className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
 
        </div>
      </div>
 
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-900 shadow-2xl backdrop-blur-lg px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left py-2.5 px-4 rounded-md text-sm font-semibold text-slate-300 hover:text-cyan-400 hover:bg-slate-900/40 uppercase tracking-wider"
            >
              {link.title}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-900 flex flex-col gap-3 px-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              <span>Florida Registered LLC</span>
            </div>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full text-center py-3 text-xs font-bold tracking-wider uppercase rounded-md bg-gradient-to-r from-cyan-600 to-amber-500 text-white shadow-md transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
