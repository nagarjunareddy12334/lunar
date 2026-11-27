import React from 'react';
import { Sparkles, Zap, Flame, Radio, Disc } from 'lucide-react';

const MARQUEE_ITEMS = [
  { text: 'SUKIA 月夜 // ANIME COUTURE 3D EXHIBITION', icon: Sparkles, color: 'text-[#ff2e93]' },
  { text: '360 GSM SHONEN ARMOR COMBED COTTON', icon: Zap, color: 'text-[#00e5ff]' },
  { text: 'LIMITED OVA DROP 01 // 150 PCS WORLDWIDE', icon: Disc, color: 'text-[#ffd600]' },
  { text: 'ZERO-SAG 3.2CM REINFORCED COLLARS', icon: Sparkles, color: 'text-[#ff85c0]' },
  { text: 'NEO-TOKYO × AKIHABARA × SHIBUYA STREETWEAR', icon: Radio, color: 'text-[#a855f7]' },
  { text: 'CEL-SHADED HIGH-DENSITY SCREENPRINTS', icon: Flame, color: 'text-[#ff2e93]' },
  { text: '魂のストリートウェア // OTAKU ATELIER', icon: Zap, color: 'text-[#00e5ff]' },
  { text: '100% ORGANIC COMBED COTTON // PRE-SHRUNK', icon: Sparkles, color: 'text-[#ffd600]' },
];

/**
 * Anime Runway Typography Ticker
 * Seamless scrolling marquee with hover pause and edge gradient masks.
 */
export default function MarqueeTicker({ reverse = false, speed = 30 }) {
  const content = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative w-full overflow-hidden py-3 bg-[#060610] border-y border-[#ff2e93]/25 group">
      {/* Edge Gradient Mask for seamless fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060610] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060610] to-transparent z-10 pointer-events-none" />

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
              <span className="text-[#ff2e93]/60 mx-2">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
