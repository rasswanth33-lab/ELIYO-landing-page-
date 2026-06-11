import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LiveSection from "./components/LiveSection";
import FeaturesSection from "./components/FeaturesSection";
import ProductShowcase from "./components/ProductShowcase";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FinalCTA from "./components/FinalCTA";
import BookingModal from "./components/BookingModal";
import { ArrowUp, Play, Sparkles, Star } from "lucide-react";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'demo' | 'trial'>('demo');

  const openModal = (type: 'demo' | 'trial') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-warm-bg text-stone-900 selection:bg-copper-100 selection:text-copper-700" id="applet-root">
      
      {/* Structural Header with live actions */}
      <Header 
        onOpenBooking={() => openModal('demo')} 
        onOpenTrial={() => openModal('trial')} 
      />

      {/* Main Sections Stack */}
      <main>
        {/* 1. Hero Section containing powerful headers and the central Interactive Workspace */}
        <Hero 
          onOpenBooking={() => openModal('demo')} 
          onOpenTrial={() => openModal('trial')} 
        />

        {/* 2. Interactive Sandbox Console (Live Section on next page) */}
        <LiveSection />

        {/* 3. Features Section bento grid with embedded mini live blueprints */}
        <FeaturesSection />

        {/* 4. Product Showcase detailing the workspace consoles */}
        <ProductShowcase />

        {/* 5. How It Works active step timeline representation with simulators */}
        <HowItWorks />

        {/* 6. Testimonials showing regional manufacturing feedback and logo indicators */}
        <Testimonials />

        {/* 7. Pricing plans with billing cycles and FAQS prompts */}
        <Pricing 
          onOpenBooking={() => openModal('demo')} 
          onOpenTrial={() => openModal('trial')} 
        />

        {/* 8. Conversion action banners and footers */}
        <FinalCTA 
          onOpenBooking={() => openModal('demo')} 
          onOpenTrial={() => openModal('trial')} 
        />
      </main>

      {/* Multi-purpose Scheduling/Trial Overlay */}
      <BookingModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
      />

      {/* Floating Scroll To Top Button for premium navigation comfort */}
      <button
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 z-30 p-3 rounded-full bg-stone-900 border border-stone-800 text-stone-300 hover:text-white shadow-xl hover:bg-copper-500 transition-all select-none duration-300"
        title="Scroll to Top"
        id="scroll-to-top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

    </div>
  );
}
