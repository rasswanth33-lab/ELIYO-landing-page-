import React from "react";
import { Star, Quote, ShieldCheck, Warehouse, Landmark } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const partners = [
    { name: "Gujarat Castings", icon: <Landmark className="h-4.5 w-4.5 text-slate-400" /> },
    { name: "Pune Forge PLC", icon: <Warehouse className="h-4.5 w-4.5 text-slate-400" /> },
    { name: "Indus Metal Group", icon: <ShieldCheck className="h-4.5 w-4.5 text-slate-400" /> },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F5] border-t border-slate-150" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-3 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Endorsed by Factory Leaders
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto font-sans leading-relaxed">
            See how managers are saving time and securing margins with Eliyo.
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TESTIMONIALS.map((test) => (
            <div 
              key={test.id}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl flex flex-col justify-between hover:shadow-[0_12px_24px_rgba(0,0,0,0.02)] hover:border-[#D97706]/20 transition-all duration-300 relative group"
              id={`testimonial-card-${test.id}`}
            >
              <div className="absolute top-6 right-6 text-orange-655 text-[#D97706]/10 pointer-events-none group-hover:text-[#D97706]/20 transition-all">
                <Quote className="h-8 w-8 fill-current" />
              </div>

              <div className="space-y-3">
                {/* 5-star ranking indicator */}
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  "{test.content}"
                </p>
              </div>

              {/* Author Details info */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col">
                <span className="text-slate-950 font-bold text-sm">{test.name}</span>
                <span className="text-slate-400 text-xs font-semibold mt-0.5">{test.role}</span>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50/50">
                  <span className="text-[#D97706] font-mono text-[9px] uppercase tracking-wider font-bold">{test.company}</span>
                  <span className="text-slate-400 text-[10px] font-semibold tracking-wide font-sans">{test.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Trust Partners banner */}
        <div className="border-t border-slate-150 pt-10 text-center space-y-4">
          <p className="text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider">
            Supporting standard workflows across major manufacturing industrial systems
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-80">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300"
                title={`${partner.name} trusted user`}
              >
                {partner.icon}
                <span className="text-slate-500 hover:text-slate-900 font-bold tracking-widest text-[11px] uppercase">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
