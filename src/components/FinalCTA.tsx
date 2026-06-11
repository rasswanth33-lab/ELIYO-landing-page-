import React, { useState } from "react";
import Logo from "./Logo";
import { Sparkles, Mail, CheckCircle, ArrowRight } from "lucide-react";

interface FinalCTAProps {
  onOpenBooking: () => void;
  onOpenTrial: () => void;
}

export default function FinalCTA({ onOpenBooking, onOpenTrial }: FinalCTAProps) {
  const [emailValue, setEmailValue] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmailValue("");
      }, 4000);
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 font-sans border-t border-stone-800" id="final-cta">
      
      {/* Large conversion section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6 border-b border-stone-800 relative overflow-hidden">
        {/* Subtle top spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[radial-gradient(ellipse_at_top,rgba(217,119,6,0.15),transparent_70%)] pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D97706] px-3.5 py-1 bg-stone-800 border border-stone-750 rounded-full inline-flex items-center gap-1.5 select-none text-center">
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" /> Secure Your Factory
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Elevate Your Billings & Stocks Today
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Install Eliyo's central OS. Calibrate materials, lock buyer ledgers, and build instant tax reports.
          </p>
        </div>

        {/* CTA Button pair / pilots subscription form */}
        <div className="max-w-sm mx-auto relative z-10 space-y-3">
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex gap-1.5 bg-stone-950 p-1.5 rounded-xl border border-stone-800">
              <div className="flex-1 flex items-center gap-2 px-2">
                <Mail className="h-4 w-4 text-stone-600 shrink-0" />
                <input 
                  type="email" 
                  required
                  placeholder="Enter your email"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  className="bg-transparent text-white text-xs focus:outline-none placeholder-stone-600 w-full font-sans"
                />
              </div>
              <button 
                type="submit"
                className="bg-[#D97706] hover:bg-amber-600 text-white font-sans font-bold text-xs px-4 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer border-0"
              >
                Join Trial
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs p-3.5 rounded-xl justify-center font-sans">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>Pilot unlocked. We will email you shortly!</span>
            </div>
          )}

          <div className="flex justify-center items-center gap-x-4 gap-y-1 text-[10px] text-stone-500 font-bold tracking-wider uppercase font-sans">
            <span>✓ No card required</span>
            <span>✦ 14-day access</span>
            <span>✓ Auto GST Sync</span>
          </div>
        </div>

      </section>

      {/* Corporate footer links columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs text-stone-400 font-sans">
        
        {/* Brand identity */}
        <div className="space-y-3">
          <Logo size="sm" textColor="text-white" />
          <p className="leading-relaxed text-stone-400">
            Eliyo creates advanced billing and warehouse control software custom-built for assembly lines and workshops.
          </p>
          <p className="text-[10px] text-stone-500 font-mono">
            © {new Date().getFullYear()} Eliyo Technologies. All Rights Reserved.
          </p>
        </div>

        {/* Industrial locations */}
        <div className="space-y-2">
          <h4 className="text-stone-200 font-bold text-xs uppercase tracking-wider">Major Hubs Served</h4>
          <ul className="space-y-1.5 text-stone-400">
            <li>GIDC Ahmedabad, Gujarat</li>
            <li>Pune Engineering Zone, Maharashtra</li>
            <li>Ludhiana Metal Cluster, Punjab</li>
            <li>Gurugram Auto-Parts Hub, Haryana</li>
          </ul>
        </div>

        {/* Product divisions */}
        <div className="space-y-2">
          <h4 className="text-stone-100 font-bold text-xs uppercase tracking-wider">Product Modules</h4>
          <ul className="space-y-1.5 text-stone-400">
            <li><a href="#showcase" className="hover:text-amber-500 transition-colors">Warehouse Multi-Bin Link</a></li>
            <li><a href="#showcase" className="hover:text-amber-500 transition-colors">GST Tax Invoice Engine</a></li>
            <li><a href="#showcase" className="hover:text-amber-500 transition-colors">Buyer Ledger Profiles</a></li>
            <li><a href="#features" className="hover:text-amber-500 transition-colors">Predictive Alerts System</a></li>
          </ul>
        </div>

        {/* Compliance statement info */}
        <div className="space-y-2">
          <h4 className="text-stone-100 font-bold text-xs uppercase tracking-wider">Compliance</h4>
          <p className="leading-relaxed text-stone-550 text-stone-500">
            Fully compatible with state tax structures including dual GST splits, customized state rates and ISO auditing models.
          </p>
          <div className="flex gap-2">
            <span className="bg-stone-850 px-2.5 py-1 rounded text-[9px] font-mono border border-stone-800">GST Ready</span>
            <span className="bg-stone-850 px-2.5 py-1 rounded text-[9px] font-mono border border-stone-800">ISO Secure</span>
          </div>
        </div>

      </section>

      {/* Final watermark / credit line */}
      <div className="bg-stone-950 py-3.5 text-center text-[9px] font-mono text-stone-600 border-t border-stone-900 select-none tracking-widest uppercase">
        ELIYO CENTRAL OPERATING OS • LATENCY 0.18ms • HIGH SECURITY INSTANCE
      </div>
    </footer>
  );
}
