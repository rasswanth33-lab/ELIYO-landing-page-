import React, { useState } from "react";
import { FileText, Layers, TrendingUp, CheckCircle, ChevronRight, Sparkles } from "lucide-react";
import { SHOWCASE_SCREENS } from "../data";

export default function ProductShowcase() {
  const [activeSegment, setActiveSegment] = useState<'billing' | 'inventory' | 'reports'>('billing');

  const screenDetails = {
    billing: {
      title: "Commercial GST Billing",
      tagline: "Speed meets financial precision",
      bullets: [
        "1-click split tax calculations (SGST, CGST, IGST) automatically mapped by state.",
        "Instant HSN and SAC code validations matching current tax definitions.",
        "Integrated payment logs and custom buyer credit agreements."
      ],
      metric: "94% faster invoicing than paper logs"
    },
    inventory: {
      title: "Assembly Stock Ledgers",
      tagline: "Absolute component visibility from raw stock to dispatch",
      bullets: [
        "Set automatic minimum safety stock thresholds with email warnings.",
        "Track raw parts, active assembly lines, and scrap ratios cleanly.",
        "Avoid sudden supply blockages and production freezes."
      ],
      metric: "Eliminates unexpected stockouts entirely"
    },
    reports: {
      title: "Operational Intelligence",
      tagline: "Track true margins with live dashboards",
      bullets: [
        "Tracks Cost of Goods Sold (COGS) dynamically as invoices are raised.",
        "Compare MoM production numbers and margins with zero manual math.",
        "Export GSTR-compliant summaries for instant filing."
      ],
      metric: "Complete trace logs ready for audits"
    }
  };

  const currentDetail = screenDetails[activeSegment];

  const syncAndScrollToDevice = (segment: 'billing' | 'inventory' | 'reports') => {
    setActiveSegment(segment);
    const deviceTabButton = document.getElementById(`tab-${segment}`);
    if (deviceTabButton) {
      deviceTabButton.click();
    }
    const deviceElement = document.getElementById("interactive-device");
    if (deviceElement) {
      deviceElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-slate-200/50" id="showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-3 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">Interactive Demo</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Designed for the Shop Floor
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto font-sans leading-relaxed">
            Click on any section below to test the active screens in our interactive system preview.
          </p>
        </div>

        {/* Layout with selector on left and dynamic explanation on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF8F5]/50 p-6 sm:p-10 rounded-3xl border border-slate-200/60 shadow-sm animate-fade-in">
          
          {/* Left panel selectors */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-[#D97706] uppercase block mb-1">SYSTEM SCREENS</span>
            
            {SHOWCASE_SCREENS.map((screen) => {
              const worksId = screen.id as 'billing' | 'inventory' | 'reports';
              const isActive = activeSegment === worksId;
              
              return (
                <div
                  key={screen.id}
                  onClick={() => syncAndScrollToDevice(worksId)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${isActive ? 'bg-white border-[#D97706]/40 shadow-sm scale-[1.01]' : 'bg-transparent border-slate-100 hover:bg-slate-50/60'}`}
                >
                  <p className="text-[9px] font-bold text-[#D97706] uppercase tracking-wider mb-0.5">{screen.subtitle}</p>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">{screen.title}</h4>
                  <p className="text-slate-500 text-xs font-sans line-clamp-2">{screen.description}</p>
                </div>
              );
            })}
          </div>

          {/* Right panel deep details */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-150 space-y-6 flex flex-col justify-between min-h-[400px]">
            
            <div className="space-y-4">
              {/* Dynamic Tag/Logo */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{currentDetail.title}</h3>
                  <p className="text-slate-500 text-xs font-bold leading-none mt-1">{currentDetail.tagline}</p>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#D97706] bg-[#D97706]/10 border border-[#D97706]/20 rounded-full px-2.5 py-1 shrink-0 w-fit">
                  Eliyo Core OS
                </span>
              </div>

              {/* Bullet list of structural value propositions */}
              <ul className="space-y-3">
                {currentDetail.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-[13px] font-sans leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metric/CTA at the base */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Key Benefit</p>
                <p className="text-xs sm:text-sm font-bold text-slate-800 font-sans">{currentDetail.metric}</p>
              </div>

              <button
                onClick={() => syncAndScrollToDevice(activeSegment)}
                className="group flex items-center justify-center gap-1 bg-[#1A1A1A] hover:bg-stone-800 text-white px-5 py-3 rounded-xl transition-all text-xs font-bold select-none cursor-pointer"
              >
                Go to Live System
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
