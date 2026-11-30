import React from 'react';

const MARQUEE_ITEMS = [
  'SUKIA ATELIER // COLLECTION 04',
  '280–360 GSM PORTUGUESE & JAPANESE COTTON',
  'ZERO-SAG 3.2CM REINFORCED COLLARS',
  'SCULPTURAL BOXY DROP-SHOULDER CUTS',
  'PRE-SHRUNK ENZYME BIO-WASHED FINISH',
  'SMALL-BATCH NUMBERED PRODUCTION',
  'BUILD YOUR 2-TEE ROTATION & SAVE 15%',
  'COMPLIMENTARY SHIPPING OVER $75',
];

/**
 * Editorial Runway Typography Ticker
 */
export default function MarqueeTicker({ reverse = false }) {
  const content = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative w-full overflow-hidden py-3.5 bg-[#070709] border-y border-white/10 group">
      {/* Edge Gradient Mask */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#070709] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#070709] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div
        className={`flex whitespace-nowrap gap-10 group-hover:[animation-play-state:paused] ${
          reverse ? 'animate-[marqueeReverse_38s_linear_infinite]' : 'animate-[marquee_38s_linear_infinite]'
        }`}
      >
        {content.map((text, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.26em] text-stone-400 select-none group-hover:text-[#f3efe6] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]/70" />
            <span className="font-medium">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
