import React from "react";
import { ArrowRight, ArrowDown, Sparkles, Star } from "lucide-react";

// @ts-expect-error - Vite asset resolution is handled at build time
import backgroundSrc from "../assets/images/industrial_background_1781093025521.png";

interface HeroProps {
  onOpenBooking: () => void;
  onOpenTrial: () => void;
}

export default function Hero({ onOpenBooking, onOpenTrial }: HeroProps) {
  return (
    <section 
      className="relative min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden py-24 px-4 sm:px-6 lg:px-8" 
      id="hero-section"
    >
      {/* Background Image Container with cover */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundSrc} 
          alt="Industrial Manufacturing Factory Background" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Darkened overlay for perfect text contrast and modern industrial feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/75 to-slate-950/90 z-10" />
      </div>

      {/* Decorative top ambient glowing accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(217,119,6,0.24),transparent_70%)] z-10 pointer-events-none" />

      {/* Core UI Overlays */}
      <div className="max-w-4xl mx-auto relative z-20 space-y-8 flex flex-col items-center">
        
        {/* Live Pulse Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#10B981]/15 text-[#10B981] rounded-full border border-[#10B981]/30 select-none animate-fade-in-down">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest font-mono">v2.0 Now Live • Eliyo Central Engine</span>
        </div>

        {/* Majestic Overlay Wording */}
        <h1 className="text-4xl sm:text-5xl lg:text-[62px] xl:text-[70px] font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl font-sans drop-shadow-xl">
          The Central OS for <span className="text-[#D97706] tracking-tight bg-gradient-to-r from-amber-400 to-[#D97706] bg-clip-text text-transparent">Manufacturing</span> Plants
        </h1>

        {/* High-contrast readable Subhead */}
        <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl font-sans drop-shadow-md">
          Fully integrated GST billing, live stock ledgers, and automated depletion alerts. Zero manual spreadsheet chaos.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
          <button
            id="cta-trial-hero"
            onClick={onOpenTrial}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#D97706] hover:bg-amber-600 active:scale-95 text-white font-sans font-bold px-8 py-4 rounded-xl shadow-lg shadow-orange-950/40 hover:shadow-orange-900/50 transition-all duration-300 text-sm cursor-pointer border-none"
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4" />
          </button>
          
          <button
            id="cta-demo-hero"
            onClick={onOpenBooking}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 backdrop-blur-md active:scale-95 text-white font-sans font-bold px-8 py-4 rounded-xl border border-white/20 transition-all duration-300 text-sm cursor-pointer"
          >
            <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></div>
            Book Live Demo
          </button>
        </div>

        {/* Trust Matrix */}
        <div className="pt-8 border-t border-white/10 w-full max-w-md flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
          <div className="flex -space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-700 font-sans flex items-center justify-center text-[10px] text-white font-bold">FE</div>
            <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 font-sans flex items-center justify-center text-[10px] text-white font-bold">ME</div>
            <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-[#D97706] flex items-center justify-center text-[10px] text-white font-bold">+2k</div>
          </div>
          <div>
            <span className="text-xs text-slate-300 font-bold block sm:inline">Powering 2,000+ assembly lines</span>
            <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 mt-1">
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="text-xs font-bold text-slate-300 ml-1">4.9 / 5.0 Rating</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bounce indicators down */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-60">
        <span className="text-[10px] font-mono tracking-widest text-[#D97706] uppercase font-bold animate-pulse">Test Sandbox Below</span>
        <ArrowDown className="h-4 w-4 text-slate-400 animate-bounce" />
      </div>
    </section>
  );
}
