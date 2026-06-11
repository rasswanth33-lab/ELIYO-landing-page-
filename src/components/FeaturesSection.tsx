import React from "react";
import { 
  Layers, 
  FileSpreadsheet, 
  Users, 
  BarChart4, 
  QrCode, 
  Bell, 
  TrendingUp,
  Cpu,
  Zap
} from "lucide-react";
import { FEATURES } from "../data";

export default function FeaturesSection() {
  const getFeatureIcon = (id: string) => {
    switch (id) {
      case "inv-management":
        return <Layers className="h-5 w-5 text-[#D97706]" />;
      case "gst-billing":
        return <FileSpreadsheet className="h-5 w-5 text-emerald-600" />;
      case "customer-control":
        return <Users className="h-5 w-5 text-teal-600" />;
      case "analytics-reports":
        return <BarChart4 className="h-5 w-5 text-amber-500" />;
      case "stock-tracking":
        return <QrCode className="h-5 w-5 text-slate-600" />;
      case "smart-notifications":
        return <Bell className="h-5 w-5 text-rose-500" />;
      default:
        return <Zap className="h-5 w-5 text-[#D97706]" />;
    }
  };

  const renderMiniDiagram = (id: string) => {
    switch (id) {
      case "inv-management":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-550">
            <span className="font-mono text-slate-400">Bin Status Sync</span>
            <div className="flex gap-1.5 font-bold">
              <span className="bg-emerald-100 text-[#10B981] text-[10px] px-2 py-0.5 rounded-full">850 kg</span>
              <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded-full">Bin B-12</span>
            </div>
          </div>
        );
      case "gst-billing":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-slate-400 font-mono font-bold">
              <span>GST Split:</span>
              <span className="text-emerald-650 text-[#10B981]">+18.00%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[70%]" />
            </div>
          </div>
        );
      case "customer-control":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2.5">
            <div className="h-6 w-6 rounded-full bg-amber-100 text-[#D97706] flex items-center justify-center font-bold text-[10px]">
              S1
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between text-slate-700 font-bold text-[11px]">
                <span className="truncate">Shyam Castings</span>
                <span className="text-slate-400 font-medium">Contract Active</span>
              </div>
            </div>
          </div>
        );
      case "analytics-reports":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-[#10B981]" />
            <span className="text-[11px] font-bold text-slate-400">Shop Margin Average:</span>
            <span className="text-emerald-600 font-bold font-mono text-[11px]">42.8%</span>
          </div>
        );
      case "stock-tracking":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lot Trace</span>
            <span className="bg-slate-900 text-white font-mono text-[9px] px-2 py-0.5 rounded-md font-bold">LOT-A78</span>
          </div>
        );
      case "smart-notifications":
        return (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span className="text-[11px] text-red-600 font-bold">Copper stock low warning</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F5]/30 relative" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-3 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">Core Features</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Streamlined Workflows
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto font-sans leading-relaxed">
            Every feature is designed from the ground up to keep your factory running with zero manual catalog chaos.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => (
            <div 
              key={feat.id} 
              className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between hover:scale-[1.01] hover:shadow-[0_12px_24px_rgba(0,0,0,0.02)] hover:border-[#D97706]/40 transition-all duration-300 group"
              id={`feature-card-${feat.id}`}
            >
              <div className="space-y-3">
                {/* Header block */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-[#FAF8F5] rounded-xl group-hover:bg-[#D97706]/10 transition-colors">
                    {getFeatureIcon(feat.id)}
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 px-2 py-0.5 bg-slate-100 border border-slate-200/30 rounded-full">
                    {feat.badge}
                  </span>
                </div>

                {/* Text attributes */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D97706] transition-colors font-sans">
                  {feat.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans">
                  {feat.description}
                </p>
              </div>

              {/* Dynamic live interactive diagram embedded */}
              {renderMiniDiagram(feat.id)}

            </div>
          ))}
        </div>

        {/* Feature endnote / hardware sync statement */}
        <div className="mt-12 text-center text-slate-400 text-xs font-mono tracking-wider flex items-center justify-center gap-1.5 max-w-lg mx-auto flex-col sm:flex-row bg-[#FAF8F5] p-3.5 rounded-xl border border-slate-200/60">
          <Cpu className="h-4 w-4 text-[#D97706] shrink-0" />
          <span className="font-bold">FULLY INTEGRABLE WITH WAREHOUSE HARDWARE & BARCODE PRINTERS.</span>
        </div>

      </div>
    </section>
  );
}
