import React, { useState } from "react";
import { PlusCircle, Database, Receipt, TrendingUp, CheckCircle, ArrowRight, Play, Layers } from "lucide-react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      title: "Register SKUs",
      description: "Quickly enter finished products and raw material components. Set your HSN codes and low-stock safety limits.",
      interactiveLabel: "Sku Ledger",
      mockContent: (
        <div className="bg-[#FAF8F5] rounded-xl p-4 border border-slate-200 text-slate-700 text-xs font-mono space-y-3.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-250 pb-2">
            <span className="text-[#D97706] font-bold">NEW COMPONENT REGISTER</span>
            <span className="text-[10px] text-slate-400">SECURE DISPATCH</span>
          </div>
          <div className="space-y-2 font-sans">
            <div>
              <label className="text-slate-400 block mb-1 uppercase tracking-wider text-[9px] font-bold">Product Item</label>
              <div className="bg-white p-2 rounded border border-slate-200 text-slate-800 text-[11px] font-semibold">12mm Copper Wire</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1 uppercase tracking-wider text-[9px] font-bold">HSN Code</label>
                <div className="bg-white p-2 rounded border border-slate-200 text-[11px] font-semibold text-slate-800">7408 (18% GST)</div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1 uppercase tracking-wider text-[9px] font-bold">Safety stock</label>
                <div className="bg-white p-2 rounded border border-slate-200 text-[11px] font-semibold text-slate-800">40 kg Limit</div>
              </div>
            </div>
          </div>
          <button className="w-full bg-[#1A1A1A] hover:bg-stone-800 text-white font-sans font-bold py-2 rounded-lg transition-colors text-xs flex items-center justify-center gap-1.5 cursor-pointer">
            <PlusCircle className="h-3.5 w-3.5 text-[#10B981]" /> Add Stock Component
          </button>
        </div>
      )
    },
    {
      step: "02",
      title: "Track Stocks",
      description: "Incoming materials or workshop updates immediately calibrate your warehouse numbers to avoid resource shortages.",
      interactiveLabel: "Live Quantities",
      mockContent: (
        <div className="bg-[#FAF8F5] rounded-xl p-4 border border-slate-200 text-slate-700 text-xs font-mono space-y-2.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-250 pb-2">
            <span className="text-emerald-600 font-bold">WAREHOUSE CONNECT</span>
            <span className="bg-emerald-100 text-[#10B981] border border-emerald-250 px-1.5 py-0.5 rounded text-[9px] font-bold">Active Sync</span>
          </div>
          <div className="space-y-1.5 text-[11px] font-sans">
            <div className="flex justify-between items-center bg-white p-2 rounded border border-slate-100">
              <span className="text-slate-700 font-medium">Raw Copper Strands</span>
              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded text-xs">450 kg (Okay)</span>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded border border-slate-100">
              <span className="text-slate-700 font-medium">Resin Compound</span>
              <span className="text-[#D97706] font-bold bg-amber-50 px-2 py-0.5 rounded text-xs">12 L (Low Stock)</span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 leading-normal font-sans text-center bg-white/40 p-2 rounded border border-slate-100">
            Smart algorithm highlights warnings.
          </div>
        </div>
      )
    },
    {
      step: "03",
      title: "Auto GST Bills",
      description: "Instant SGST & CGST calculations, consumer state lookup, and transaction logs completed in milliseconds.",
      interactiveLabel: "GST Invoicing Engine",
      mockContent: (
        <div className="bg-[#FAF8F5] rounded-xl p-4 border border-slate-200 text-slate-700 text-xs font-mono space-y-2.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-250 pb-1.5">
            <span className="text-[#D97706] font-bold">TAX INVOICE RECORD</span>
            <span className="text-[10px] text-slate-400">INV-2026-904</span>
          </div>
          <div className="space-y-1 text-[11px] font-sans text-slate-600">
            <div className="flex justify-between">
              <span>Client Ledger:</span>
              <span className="text-slate-950 font-semibold">Omega Fab</span>
            </div>
            <div className="flex justify-between">
              <span>Base Subtotal:</span>
              <span className="text-slate-950 font-semibold">₹2,45,000</span>
            </div>
            <div className="flex justify-between">
              <span>CGST + SGST (18%):</span>
              <span className="text-[#D97706] font-semibold">+₹44,100</span>
            </div>
            <div className="w-full h-px bg-slate-200 my-1" />
            <div className="flex justify-between text-slate-950 font-bold text-xs">
              <span>Grand Total:</span>
              <span className="text-[#10B981]">₹2,89,100</span>
            </div>
          </div>
          <div className="text-[10.5px] text-[#10B981] bg-emerald-100/40 p-2 rounded-lg border border-emerald-200/30 font-sans flex items-center gap-1">
            <CheckCircle className="h-3.5 w-3.5 shrink-0" /> Approved & Posted.
          </div>
        </div>
      )
    },
    {
      step: "04",
      title: "Analyze Profits",
      description: "Get pristine visual overviews of Cost of Goods Sold (COGS) and actual shop-floor margins, cleanly computed.",
      interactiveLabel: "Profit Analytics",
      mockContent: (
        <div className="bg-[#FAF8F5] rounded-xl p-4 border border-slate-200 text-slate-700 text-xs font-mono space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-250 pb-1.5">
            <span className="text-slate-950 font-bold">BI MARGIN OVERVIEW</span>
            <span className="text-[10px] text-slate-400">MONTHLY SUMMARY</span>
          </div>
          <div className="space-y-2 font-sans">
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Gross Invoiced:</span>
              <span className="text-slate-950 font-bold">₹84.18L</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Net Margin Rate:</span>
              <span className="text-[#10B981] font-bold">42.8%</span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#10B981] w-[84%]" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-sans">
            <div className="bg-white p-1.5 rounded border border-slate-100">
              <p className="text-slate-400">Waste Index</p>
              <p className="font-bold text-[#D97706]">1.4% (Low)</p>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-100">
              <p className="text-slate-400">Client Debts</p>
              <p className="font-bold text-emerald-600">0.0% (Clear)</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-slate-200/50 relative overflow-hidden" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-3 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Easy Factory Setup
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-lg mx-auto font-sans leading-relaxed">
            Four simple steps to connect and standardize your material ledgers with Eliyo.
          </p>
        </div>

        {/* Workflow container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left panel index list */}
          <div className="lg:col-span-6 space-y-3">
            {steps.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`group p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${isActive ? 'bg-[#FAF8F5] border-slate-200 shadow-sm' : 'bg-transparent border-transparent hover:bg-slate-50'}`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`font-bold text-sm leading-none shrink-0 ${isActive ? 'text-[#D97706]' : 'text-slate-300 group-hover:text-slate-500'}`}>
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className={`text-xs font-sans leading-relaxed ${isActive ? 'text-slate-600' : 'text-slate-500'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel dynamic simulated preview workspace */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative w-full max-w-sm mx-auto">
              {/* Premium geometric frame */}
              <div className="absolute -inset-4 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.04),rgba(16,185,129,0.04)_70%,transparent)] rounded-3xl" />
              <div className="relative bg-white border border-slate-200 p-5 rounded-3xl shadow-lg space-y-4">
                
                {/* Simulated frame title */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 font-bold uppercase">ELIYO SYSTEM PREVIEW</span>
                  <span className="text-[9px] font-sans tracking-wide px-2.5 py-0.5 rounded-full bg-[#D97706]/10 text-[#D97706] font-bold uppercase">
                    {steps[activeStep].interactiveLabel}
                  </span>
                </div>

                {/* Animated content slots */}
                <div className="min-h-[210px] flex flex-col justify-center">
                  {steps[activeStep].mockContent}
                </div>

                {/* Simulated pagination helper */}
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 font-mono mt-2 pt-2 border-t border-slate-100">
                  <span>Step {activeStep + 1} of 4</span>
                  <div className="flex gap-1.5">
                    {steps.map((_, idx) => (
                      <span 
                        key={idx} 
                        onClick={() => setActiveStep(idx)}
                        className={`h-1.5 rounded-full cursor-pointer transition-all ${idx === activeStep ? 'w-5 bg-[#D97706]' : 'w-1.5 bg-slate-200'}`}
                      />
                    ))}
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
