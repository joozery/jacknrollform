"use client";

import { EventInfo } from "@/components/landing/EventInfo";
import { CountdownTimer } from "@/components/landing/CountdownTimer";
import { RegistrationModal } from "@/components/landing/RegistrationModal";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [showScrollBtn, setShowScrollBtn] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Hide the scroll button if the user scrolls down
      if (window.scrollY > 50) {
        setShowScrollBtn(false);
      } else {
        setShowScrollBtn(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  };

  return (
    <main className="min-h-[100svh] w-full bg-[#1a0000] flex flex-col items-center justify-start xl:justify-center relative overflow-x-hidden">
      
      {/* Dynamic Blurred Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-top bg-no-repeat blur-[100px] opacity-70 scale-110 hidden md:block pointer-events-none"
        style={{ backgroundImage: "url('/bannerdasbord.png')" }}
      />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-top bg-no-repeat blur-[80px] opacity-70 scale-110 block md:hidden pointer-events-none"
        style={{ backgroundImage: "url('/moblie.png')" }}
      />
      
      {/* Subtle uniform overlay */}
      <div className="absolute inset-0 z-0 bg-[#3a0000]/10 pointer-events-none" />

      {/* Main Content */}
      <section className="relative w-full max-w-[1920px] mx-auto flex flex-col items-center z-10 xl:py-12">
        
        {/* Desktop Banner */}
        <div className="w-full relative hidden md:block drop-shadow-[0_0_50px_rgba(255,0,0,0.15)]">
          <img 
            src="/bannerdasbord.png" 
            alt="Meet & Greet 2026 Banner Desktop" 
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Mobile Banner */}
        <div className="w-full relative block md:hidden drop-shadow-[0_0_30px_rgba(255,0,0,0.2)]">
          <img 
            src="/moblie.png" 
            alt="Meet & Greet 2026 Banner Mobile" 
            className="w-full h-auto object-contain block"
          />
        </div>

        {/* Content Overlay - Overlapping the banner */}
        <div className="w-full max-w-[1250px] mx-auto px-3 sm:px-4 -mt-16 sm:-mt-20 md:-mt-8 lg:-mt-12 relative z-20 pb-0 md:pb-12 mb-0">
          
          {/* Bottom Bar Section */}
          <div className="bg-gradient-to-r from-[#6b0303] via-[#8c0808] to-[#590101] rounded-[2rem] p-5 md:p-6 lg:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex flex-col xl:flex-row items-center justify-between border border-red-500/30 gap-6 xl:gap-6 backdrop-blur-xl">
            
            {/* Left Side: Event Info */}
            <div className="w-full xl:w-auto xl:flex-1">
              <EventInfo />
            </div>

            {/* Right Side: Button & Countdown */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-5 lg:gap-6 w-full xl:w-auto shrink-0">
              <RegistrationModal>
                <button className="bg-gradient-to-b from-yellow-300 to-yellow-500 hover:from-yellow-400 hover:to-yellow-600 text-[#590101] font-bold text-sm md:text-base px-8 py-3.5 md:px-8 md:py-4 rounded-full shadow-[0_4px_15px_rgba(250,204,21,0.4)] hover:shadow-[0_6px_20px_rgba(250,204,21,0.6)] hover:-translate-y-0.5 transition-all duration-200 border-2 border-yellow-200/50 uppercase tracking-wide whitespace-nowrap w-full md:w-auto">
                  ลงทะเบียนร่วมกิจกรรม
                </button>
              </RegistrationModal>
              <CountdownTimer targetDateStr="2026-07-15T13:00:00" />
            </div>

          </div>
        </div>
      </section>

      {/* Mobile Scroll Indicator Button */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 xl:hidden transition-opacity duration-300 ${showScrollBtn ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <button 
          onClick={scrollToBottom}
          className="flex items-center gap-2 bg-black/70 backdrop-blur-md text-white px-5 py-2.5 rounded-full border border-white/20 animate-bounce shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
        >
          <span className="text-xs font-medium tracking-wide">เลื่อนลง</span>
          <ChevronDown className="w-4 h-4 text-yellow-400" />
        </button>
      </div>

    </main>
  );
}
