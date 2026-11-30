import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

const ANNOUNCEMENTS = [
  { text: 'COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS OVER $75', code: null },
  { text: 'WELCOME OFFER — USE CODE "SUKIA15" FOR 15% OFF YOUR FIRST ORDER', code: 'SUKIA15' },
  { text: 'COLLECTION 04: 280–360 GSM ARCHITECTURAL HEAVYWEIGHT TEES NOW LIVE', code: null },
  { text: 'ENGINEERED 3.2CM ZERO-SAG COLLARS & EASY 30-DAY EXCHANGES', code: null }
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[currentIndex];

  return (
    <div className="bg-[#060608] border-b border-white/10 text-stone-300 text-xs py-2 px-4 relative overflow-hidden select-none z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-stone-500 text-[10px] font-mono tracking-widest uppercase">
          <span>MILLED IN PORTUGAL &amp; JAPAN</span>
        </div>

        {/* Center Rotating Message */}
        <div className="flex-1 flex items-center justify-center gap-2 text-center font-medium tracking-wider text-[11px] sm:text-xs">
          <Sparkles className="w-3 h-3 text-[#c8a97e] shrink-0" />
          <span className="transition-all duration-500 font-mono text-[#f3efe6]/90">{current.text}</span>
          {current.code && (
            <span className="hidden sm:inline-block bg-[#c8a97e]/15 text-[#c8a97e] font-mono font-semibold px-2 py-0.5 rounded text-[10px] border border-[#c8a97e]/35">
              {current.code}
            </span>
          )}
        </div>

        {/* Right Guarantee */}
        <div className="hidden md:flex items-center gap-2 text-stone-400 text-[10px] font-mono tracking-wider uppercase">
          <ShieldCheck className="w-3.5 h-3.5 text-[#c8a97e]" />
          <span>100% COMBED COTTON</span>
        </div>
      </div>
    </div>
  );
}
