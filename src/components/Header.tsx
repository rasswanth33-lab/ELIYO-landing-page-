import React, { useState } from "react";
import Logo from "./Logo";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenTrial: () => void;
}

export default function Header({ onOpenBooking, onOpenTrial }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Sandbox", href: "#live-sandbox" },
    { label: "Features", href: "#features" },
    { label: "Live Demo", href: "#showcase" },
    { label: "Workflow", href: "#how-it-works" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/90 backdrop-blur-md border-b border-slate-200/50" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo container */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center">
              <Logo size="md" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] font-sans font-bold text-slate-550 text-slate-500 hover:text-[#D97706] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="cta-book-demo-header"
              onClick={onOpenBooking}
              className="text-slate-700 hover:text-slate-900 text-[13px] font-bold font-sans px-4 py-2 hover:bg-slate-100 rounded-lg transition-all"
            >
              Book Demo
            </button>
            <button
              id="cta-start-now-header"
              onClick={onOpenTrial}
              className="group flex items-center gap-1.5 bg-[#D97706] hover:bg-amber-600 text-white text-[13px] font-bold font-sans px-4.5 py-2.5 rounded-full transition-all duration-300 shadow-sm shadow-orange-900/10"
            >
              Start Trial
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-150 bg-[#FAF8F5] p-5 space-y-4 shadow-lg absolute top-20 left-0 w-full" id="mobile-nav-panel">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-sans font-bold text-slate-700 hover:bg-[#D97706]/5 hover:text-[#D97706] rounded-xl"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="border-t border-slate-200/60 pt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full text-center text-slate-700 bg-white border border-slate-200 font-sans font-bold text-sm py-3 rounded-xl"
            >
              Book Demo
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrial();
              }}
              className="w-full text-center text-white bg-[#D97706] hover:bg-amber-600 font-sans font-bold text-sm py-3 rounded-xl transition-colors"
            >
              Start Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
