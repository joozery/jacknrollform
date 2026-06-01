"use client";

import { useEffect, useState } from "react";

export function CountdownTimer({ targetDateStr }: { targetDateStr: string }) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(targetDateStr);
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDateStr]);

  if (!mounted) {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-xl w-full lg:w-auto min-w-[280px] md:min-w-[320px] h-[110px] animate-pulse"></div>
    );
  }

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center justify-center bg-gray-50/80 rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border border-gray-100 w-[60px] h-[70px] md:w-[65px] md:h-[75px] transition-all hover:shadow-md hover:-translate-y-0.5">
      <span className="text-2xl md:text-3xl font-extrabold text-red-600 tracking-tighter leading-none">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-[10px] md:text-[11px] text-gray-500 font-semibold mt-1 tracking-wide">{label}</span>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl p-3 md:p-4 shadow-2xl w-full lg:w-auto min-w-[280px] md:min-w-[320px] relative overflow-hidden border border-white/40">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-100 via-red-500 to-red-100 opacity-80" />
      
      <div className="text-center mb-3 flex items-center justify-center gap-2">
        <span className="w-4 h-[1px] bg-red-200 rounded-full hidden sm:block"></span>
        <span className="text-red-600 font-bold text-sm tracking-tight">กิจกรรม</span>
        <span className="text-gray-800 font-bold text-sm tracking-tight">เริ่มในอีก</span>
        <span className="w-4 h-[1px] bg-red-200 rounded-full hidden sm:block"></span>
      </div>
      <div className="flex justify-center gap-2 md:gap-3 relative z-20">
        <TimeBox value={timeLeft.days} label="วัน" />
        <TimeBox value={timeLeft.hours} label="ชั่วโมง" />
        <TimeBox value={timeLeft.minutes} label="นาที" />
        <TimeBox value={timeLeft.seconds} label="วินาที" />
      </div>
    </div>
  );
}
