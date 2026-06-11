import React, { useState } from "react";
import { X, Calendar, User, Building2, Phone, Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";
import Logo from "./Logo";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'demo' | 'trial';
}

export default function BookingModal({ isOpen, onClose, type }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    factoryName: "",
    phone: "",
    hubLocation: "Gujarat",
    employeeCount: "10-50",
    slotDate: "2026-06-12",
    slotTime: "11:00 AM"
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      factoryName: "",
      phone: "",
      hubLocation: "Gujarat",
      employeeCount: "10-50",
      slotDate: "2026-06-12",
      slotTime: "11:00 AM"
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm select-none" id="booking-modal-overlay">
      <div className="relative w-full max-w-lg bg-warm-bg rounded-2xl border border-stone-200 shadow-2xl overflow-hidden font-sans">
        
        {/* Header segment with Logo */}
        <div className="bg-stone-50 border-b border-stone-200/60 p-5 flex items-center justify-between">
          <Logo size="sm" />
          <button 
            onClick={handleReset}
            className="p-1 rounded bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-500 hover:text-stone-850 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Form Info titles depending on Type */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-copper-600 font-bold uppercase tracking-widest block">
                  {type === 'demo' ? 'Automated Scheduling Systems' : 'Immediate Factory Pilot Activation'}
                </span>
                <h3 className="text-xl font-display font-medium text-stone-900">
                  {type === 'demo' ? 'Schedule a Live Production Walkthrough' : 'Launch Your 14-day Free Sandbox'}
                </h3>
                <p className="text-stone-500 text-xs font-sans">
                  {type === 'demo' 
                    ? 'Connect synchronously with an Eliyo technical engineer, and map your direct industrial inventory needs.'
                    : 'Configure your company details to automatically seed custom tax and warehouse ledger structures.'
                  }
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Full name input */}
                <div className="space-y-1">
                  <label className="text-stone-600 text-xs font-bold block">Contact Person's Name</label>
                  <div className="flex bg-white border border-stone-200 hover:border-stone-300 focus-within:border-copper-500 rounded-lg p-2.5 items-center gap-2.5 transition-colors">
                    <User className="h-4 w-4 text-stone-400 shrink-0" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Shyam Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-transparent text-stone-850 text-xs sm:text-sm focus:outline-none w-full"
                    />
                  </div>
                </div>

                {/* Factory Name Input */}
                <div className="space-y-1">
                  <label className="text-stone-600 text-xs font-bold block">Industrial Unit or Factory Name</label>
                  <div className="flex bg-white border border-stone-200 hover:border-stone-300 focus-within:border-copper-500 rounded-lg p-2.5 items-center gap-2.5 transition-colors">
                    <Building2 className="h-4 w-4 text-stone-400 shrink-0" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Verma Casting Hub Ltd."
                      value={formData.factoryName}
                      onChange={(e) => setFormData({...formData, factoryName: e.target.value})}
                      className="bg-transparent text-stone-850 text-xs sm:text-sm focus:outline-none w-full"
                    />
                  </div>
                </div>

                {/* Grid phone / hub parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-stone-600 text-xs font-bold block">Phone Contact</label>
                    <div className="flex bg-white border border-stone-200 hover:border-stone-300 focus-within:border-copper-500 rounded-lg p-2.5 items-center gap-2.5 transition-colors">
                      <Phone className="h-4 w-4 text-stone-400 shrink-0" />
                      <input 
                        type="tel" 
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="bg-transparent text-stone-850 text-xs sm:text-sm focus:outline-none w-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-600 text-xs font-bold block">Manufacturing Cluster Hub</label>
                    <select 
                      value={formData.hubLocation}
                      onChange={(e) => setFormData({...formData, hubLocation: e.target.value})}
                      className="bg-white border border-stone-200 hover:border-stone-300 focus:border-copper-100 focus:outline-none rounded-lg p-2.5 text-xs sm:text-sm text-stone-850 w-full"
                    >
                      <option value="Gujarat">Gujarat Hub</option>
                      <option value="Pune">Pune Zone</option>
                      <option value="Ludhiana">Ludhiana Cluster</option>
                      <option value="Haryana">Gurugram Belt</option>
                      <option value="Other">Other Industrial Cluster</option>
                    </select>
                  </div>
                </div>

                {/* Additional parameters depending on TYPE */}
                {type === 'demo' ? (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="space-y-1">
                      <label className="text-stone-600 text-xs font-bold block">Session Date</label>
                      <input 
                        type="date" 
                        value={formData.slotDate}
                        onChange={(e) => setFormData({...formData, slotDate: e.target.value})}
                        className="bg-white border border-stone-200 hover:border-stone-300 focus:border-copper-100 focus:outline-none rounded-lg p-2.5 text-xs text-stone-850 w-full"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-stone-600 text-xs font-bold block">Preferred Time</label>
                      <select 
                        value={formData.slotTime}
                        onChange={(e) => setFormData({...formData, slotTime: e.target.value})}
                        className="bg-white border border-stone-200 hover:border-stone-300 focus:border-copper-100 focus:outline-none rounded-lg p-2.5 text-xs text-stone-850 w-full"
                      >
                        <option value="11:00 AM">11:00 AM IST</option>
                        <option value="02:00 PM">02:00 PM IST</option>
                        <option value="04:00 PM">04:00 PM IST</option>
                        <option value="06:00 PM">06:00 PM IST</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1 pt-1">
                    <label className="text-stone-600 text-xs font-bold block">Factory Workforce Strength</label>
                    <select 
                      value={formData.employeeCount}
                      onChange={(e) => setFormData({...formData, employeeCount: e.target.value})}
                      className="bg-white border border-stone-200 hover:border-stone-300 focus:border-copper-100 focus:outline-none rounded-lg p-2.5 text-xs sm:text-sm text-stone-850 w-full"
                    >
                      <option value="Under 10">Under 10 Fabricators</option>
                      <option value="10-50">10 to 50 active personnel</option>
                      <option value="50-200">50 to 200 engineers</option>
                      <option value="200+">Over 200+ factory workers</option>
                    </select>
                  </div>
                )}

              </div>

              {/* Action Submit */}
              <button 
                type="submit"
                id="booking-form-submit"
                className="w-full bg-copper-500 hover:bg-copper-600 text-white font-sans font-semibold py-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                {type === 'demo' ? 'Authorize Booking Request' : 'Instantly Seed Trial Sandbox'}
              </button>

              <p className="text-center text-[10px] text-stone-400 font-sans">
                By proceeding, you authorize Eliyo core setup engineers to schedule call parameters. Zero sales SPAM. Guarantee.
              </p>

            </form>
          ) : (
            /* Success simulated callback screen */
            <div className="text-center py-10 space-y-6" id="booking-success-screen">
              <div className="h-16 w-16 bg-emerald-100/90 text-emerald-600 flex items-center justify-center rounded-3xl mx-auto border border-emerald-500/20">
                <CheckCircle2 className="h-10 w-10 stroke-[2]" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-emerald-600 font-bold uppercase p-1 bg-emerald-100 rounded">
                  TRANSACTION CONFIRMED
                </span>
                <h4 className="text-2xl font-display font-bold text-stone-900">
                  {type === 'demo' ? 'Demonstration Slot Scheduled' : 'SaaS Sandbox Initiated!'}
                </h4>
                <p className="text-stone-600 text-sm max-w-sm mx-auto font-sans">
                  {type === 'demo' 
                    ? `Thank you, ${formData.name}. We registered a live session for "${formData.factoryName}" on ${formData.slotDate} at ${formData.slotTime}. A secure meeting link has been configured.`
                    : `Active client account codes issued for "${formData.factoryName}". Initializing seed components lists in the Gujarat database cluster. Check your phone for verification.`
                  }
                </p>
              </div>

              {/* Simulation metrics parameters */}
              <div className="bg-stone-50 border border-stone-200/60 rounded-xl p-4 text-left font-mono text-xs text-stone-500 space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span>Authorized Unit:</span>
                  <span className="text-stone-800 font-bold">{formData.factoryName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hub Coordinates:</span>
                  <span className="text-stone-800">{formData.hubLocation} Industrial Zone</span>
                </div>
                <div className="flex justify-between">
                  <span>Secure Token Hash:</span>
                  <span className="text-copper-600 font-bold">ELY-8520-X15</span>
                </div>
              </div>

              <button 
                onClick={handleReset}
                className="bg-stone-950 hover:bg-copper-500 text-stone-50 hover:text-white font-sans font-semibold text-xs py-3 px-8 rounded-xl transition-all cursor-pointer select-none uppercase tracking-wider"
              >
                Close and Return to Workplace
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
