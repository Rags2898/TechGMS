import React from 'react';
import logo2Img from './logo2.png';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxxl';
}

export default function Logo({ className = '', iconOnly = false, size = 'md' }: LogoProps) {
  // Size mapping for standard and icon-only configurations
  const sizeMap = {
    sm: {
      container: 'h-8 w-8',
      banner: 'w-32 sm:w-36',
    },
    md: {
      container: 'h-12 w-12',
      banner: 'w-48 sm:w-56',
    },
    lg: {
      container: 'h-24 w-24',
      banner: 'w-72 sm:w-80',
    },
    xl: {
      container: 'h-40 w-40',
      banner: 'w-96 sm:w-[420px]',
    },
    xxxl: {
      container: 'h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] md:h-[480px] md:w-[480px]',
      banner: 'w-[320px] sm:w-[520px] md:w-[720px]',
    },
  };

  const selectedSize = sizeMap[size];

  // Renders the high-fidelity cybernetic wing icon isolated from the main banner
  if (iconOnly) {
    return (
      <div 
        className={`relative ${selectedSize.container} overflow-hidden rounded-xl flex items-center justify-center shrink-0 border border-white/5 bg-[#04060c]/40 hover:border-cyan-500/20 transition-all duration-300 ${className}`}
      >
        <img
          src={logo2Img}
          alt="GSM Cybernetic Icon"
          className="absolute max-w-none w-[220%] h-auto -translate-y-[22.5%] object-contain select-none pointer-events-none filter drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]"
        />
      </div>
    );
  }

  // Renders the glorious complete logo with integrated typography and background glow
  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div 
        className="relative group overflow-hidden transition-all duration-500"
        style={{
          maskImage: 'radial-gradient(ellipse 96% 92% at 50% 50%, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 96% 92% at 50% 50%, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0) 100%)',
        }}
      >
        <img
          src={logo2Img}
          alt="Technology GSM LLC"
          className={`${selectedSize.banner} h-auto object-contain transition-all duration-700 w-full group-hover:scale-[1.02] filter drop-shadow-[0_0_35px_rgba(234,179,8,0.25)] drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]`}
        />
      </div>
    </div>
  );
}
