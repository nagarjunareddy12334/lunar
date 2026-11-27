import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

const ANNOUNCEMENTS = [
  { text: '🏴‍☠️ FREE WORLDWIDE SHIPPING ON GRAND LINE ORDERS OVER $75', code: null },
  { text: 'USE BOUNTY CODE "ONEPIECE15" FOR 15% OFF ALL STRAW HAT DROPS', code: 'ONEPIECE15' },
  { text: '新世界 NEW WORLD DROP: 280–360 GSM GEAR 5 & HAKI HEAVYWEIGHT TEES LIVE', code: null },
  { text: 'LIFETIME ZERO-SAG COLLAR ARMOR & 30-DAY TREASURE EXCHANGES', code: null }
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
    <div className="bg-[#04060d] border-b border-[#f5b700]/25 text-slate-300 text-xs py-2 px-4 relative overflow-hidden select-none z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Center Rotating Message */}
        <div className="flex-1 flex items-center justify-center gap-2 text-center font-medium tracking-wider text-[11px] sm:text-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#f5b700] shrink-0 animate-pulse" />
          <span className="transition-all duration-500 font-mono text-slate-100">{current.text}</span>
          {current.code && (
            <span className="hidden sm:inline-block bg-[#e63946]/20 text-[#ffd60a] font-mono font-bold px-2 py-0.5 rounded text-[10px] border border-[#f5b700]/45 shadow-[0_0_10px_rgba(245,183,0,0.3)]">
              ☠️ {current.code}
            </span>
          )}
        </div>

        {/* Right Guarantee */}
        <div className="hidden md:flex items-center gap-2 text-[#38bdf8] text-[11px] font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-[#f5b700]" />
          <span>HAKI-GRADE 100% COTTON</span>
        </div>
      </div>
    </div>
  );
}
