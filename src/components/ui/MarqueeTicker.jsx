import React from 'react';
import { Sparkles, Zap, Flame, Radio, Disc } from 'lucide-react';

const MARQUEE_ITEMS = [
  { text: 'SUKIA 麦わら // ONE PIECE GRAND LINE 3D EXHIBITION', icon: Sparkles, color: 'text-[#f5b700]' },
  { text: '360 GSM ARMAMENT HAKI COMBED COTTON', icon: Zap, color: 'text-[#e63946]' },
  { text: 'WANTED BOUNTY DROP 01 // 150 PCS WORLDWIDE', icon: Disc, color: 'text-[#38bdf8]' },
  { text: 'ZERO-SAG 3.2CM REINFORCED COLLARS', icon: Sparkles, color: 'text-[#f5b700]' },
  { text: 'EAST BLUE × WANO KUNI × EGGHEAD ISLAND', icon: Radio, color: 'text-[#c084fc]' },
  { text: 'GEAR 5 & JOLLY ROGER HD SCREENPRINTS', icon: Flame, color: 'text-[#e63946]' },
  { text: '海賊王に俺はなる // STRAW HAT ATELIER', icon: Zap, color: 'text-[#38bdf8]' },
  { text: '100% ORGANIC COMBED COTTON // PRE-SHRUNK', icon: Sparkles, color: 'text-[#f5b700]' },
];

/**
 * One Piece Grand Line Runway Typography Ticker
 */
export default function MarqueeTicker({ reverse = false, speed = 30 }) {
  const content = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative w-full overflow-hidden py-3 bg-[#050811] border-y border-[#f5b700]/25 group">
      {/* Edge Gradient Mask for seamless fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050811] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050811] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div
        className={`flex whitespace-nowrap gap-12 group-hover:[animation-play-state:paused] ${
          reverse ? 'animate-[marqueeReverse_35s_linear_infinite]' : 'animate-[marquee_35s_linear_infinite]'
        }`}
      >
        {content.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-slate-300 select-none group-hover:text-white transition-colors"
            >
              <IconComp className={`w-3.5 h-3.5 ${item.color} shrink-0 animate-pulse`} />
              <span className="font-semibold">{item.text}</span>
              <span className="text-[#f5b700]/65 mx-2">☠</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
