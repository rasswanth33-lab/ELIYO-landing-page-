import React, { useState } from "react";
import { Check, Info, Sparkles, HelpCircle } from "lucide-react";
import { PRICING_PLANS } from "../data";

interface PricingProps {
  onOpenBooking: () => void;
  onOpenTrial: () => void;
}

export default function Pricing({ onOpenBooking, onOpenTrial }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('annually');

  const handleCtaClick = (id: string) => {
    if (id === 'enterprise') {
      onOpenBooking();
    } else {
      onOpenTrial();
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-t border-slate-200/50 relative overflow-hidden" id="pricing">
      {/* Radiant glow spotlight over Pricing Section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.06),transparent_70%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-3 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">Pricing Plans</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Simple, Transparent Rates
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto font-sans leading-relaxed">
            Choose a plan that fits your factory capacity. No contract required, cancel anytime.
          </p>

          {/* Toggle Button for annual vs monthly billing */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200/60 p-1 rounded-xl select-none">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-1.5 font-sans font-bold text-xs rounded-lg transition-all ${billingCycle === 'monthly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annually')}
                className={`relative px-3.5 py-1.5 font-sans font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 ${billingCycle === 'annually' ? 'bg-[#D97706] text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Annually
                <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold font-mono ${billingCycle === 'annually' ? 'bg-white/20 text-white' : 'bg-orange-100 text-orange-700'}`}>
                  SAVE 25%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-12">
          {PRICING_PLANS.map((plan) => {
            const currentPrice = billingCycle === 'annually' ? plan.priceAnnually : plan.priceMonthly;
            const finalTermLabel = billingCycle === 'annually' ? '/ mo (yearly)' : '/ mo (monthly)';
            
            return (
              <div 
                key={plan.id}
                className={`bg-[#FAF8F5]/40 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${plan.popular ? 'border-[#D97706] shadow-sm bg-white ring-4 ring-[#D97706]/5 scale-[1.01]' : 'border-slate-200 hover:border-slate-350 shadow-sm'}`}
              >
                {/* Popular ribbon indicator */}
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 flex items-center gap-1 bg-[#D97706] text-white text-[9px] font-mono uppercase tracking-wider font-bold py-1 px-3.5 rounded-full select-none shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    RECOMMENDED CHOICE
                  </div>
                )}

                <div className="space-y-5">
                  {/* Plan header details */}
                  <div>
                    <span className="text-xs font-bold text-[#D97706] block uppercase tracking-wider">{plan.name}</span>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight flex items-baseline">
                      ₹{currentPrice.toLocaleString('en-IN')}
                      <span className="text-xs font-sans text-slate-400 font-semibold ml-1.5 tracking-normal">
                        {finalTermLabel}
                      </span>
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed font-sans">{plan.description}</p>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Feature Checklist */}
                  <div className="space-y-2.5">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Included:</p>
                    <ul className="space-y-2">
                      {plan.features.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-sans">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card footer actions element */}
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleCtaClick(plan.id)}
                    className={`w-full font-sans font-bold py-3 rounded-xl transition-all cursor-pointer text-xs uppercase tracking-wider ${plan.popular ? 'bg-[#D97706] text-white hover:bg-amber-600 shadow-sm' : 'bg-slate-100 hover:bg-slate-200/80 text-slate-800'}`}
                  >
                    {plan.ctaText}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Dynamic FAQ prompt bar */}
        <div className="max-w-xl mx-auto text-center space-y-1 text-xs text-slate-500 font-sans bg-[#FAF8F5] border border-slate-150 p-4 rounded-xl">
          <HelpCircle className="h-4 w-4 text-[#D97706] mx-auto mb-1" />
          <p>Need on-site deployment or high-capacity offline server installations?</p>
          <button 
            onClick={onOpenBooking}
            className="text-[#D97706] hover:underline font-bold cursor-pointer inline-block"
          >
            Schedule a brief session with our industrial team.
          </button>
        </div>

      </div>
    </section>
  );
}
