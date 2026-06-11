import React from "react";
import InteractiveDeviceMockup from "./InteractiveDeviceMockup";
import { Sparkles, Cpu, Activity } from "lucide-react";

export default function LiveSection() {
  return (
    <section className="bg-[#FAF8F5] py-20 border-b border-slate-200" id="live-sandbox">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content describing the live play sandbox */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-[#D97706] rounded-full text-xs font-bold uppercase tracking-widest font-mono border border-amber-500/20">
            <Cpu className="h-3.5 w-3.5" />
            Live Client Simulation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Interactive Manufacturing Sandbox
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Experience the real-time feedback loops of Eliyo OS. Click buttons inside the mock dashboard below to create dynamic tax invoices, shift stock levels, and explore live business intelligence graphing.
          </p>
        </div>

        {/* Embedded Interactive Device Console Component with custom drop shadow frames */}
        <div className="relative">
          {/* Subtle background industrial glows */}
          <div className="absolute -top-12 -left-12 w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.06),transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06),transparent_70%)] pointer-events-none" />
          
          <div className="relative z-10">
            <InteractiveDeviceMockup />
          </div>
        </div>

      </div>
    </section>
  );
}
