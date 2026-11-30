import React, { useState } from 'react';
import { Layers, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';

const GSM_TIERS = [
  {
    gsm: '280 GSM',
    title: 'Mid-Heavyweight Washed',
    tag: 'WARM-WEATHER DRAPE',
    desc: 'Breathable yet structured jersey with a broken-in handfeel. Ideal for stone mineral washes and effortless year-round layering.',
    features: ['Combed organic ring-spun cotton', 'Fluid relaxed drape', 'Breathable in warm climates', 'Pre-shrunk enzyme finish']
  },
  {
    gsm: '320 GSM',
    title: 'Heavyweight Atelier Core',
    tag: 'SIGNATURE WEIGHT',
    desc: 'Our signature everyday weight. Delivers a crisp, architectural drop-shoulder silhouette that resists creasing and holds clean lines.',
    features: ['Long-staple Portuguese cotton', 'Zero transparency in light tones', '3.2cm zero-sag ribbed collar', 'Bio-polished anti-pilling wash']
  },
  {
    gsm: '360 GSM',
    title: 'Ultra-Dense Interlock',
    tag: 'SCULPTURAL BLANK',
    desc: 'Double-knit luxury interlock weave. Substantial, opaque, and engineered to retain its tailored boxy form over years of wear.',
    features: ['Double-knit dense interlock', 'Zero body clinging', '3.5cm chunky tubular collar', 'Milled in Milan & Kyoto']
  }
];

export default function FabricGuideSection({ onShopWeight }) {
  const { playClick } = useSoundFX();
  const [activeTier, setActiveTier] = useState(1);

  return (
    <section id="fabric-guide" className="py-24 bg-[#0d0d10] border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#c8a97e] block mb-2">
              05 // TEXTILE ENGINEERING LAB
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f3efe6] font-display">
              Cotton Weight &amp;{' '}
              <span className="font-editorial italic font-semibold normal-case text-4xl sm:text-5xl text-[#c8a97e]">
                GSM Spec
              </span>
            </h2>
          </div>
          <p className="text-stone-400 text-sm max-w-md font-light leading-relaxed">
            GSM measures <span className="text-[#f3efe6] font-mono">Grams per Square Meter</span>. Select a weight tier below to compare drape, weave density, and collar construction.
          </p>
        </div>

        {/* 3-Tier Weight Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {GSM_TIERS.map((tier, idx) => {
            const isSelected = activeTier === idx;
            return (
              <div
                key={tier.gsm}
                onClick={() => {
                  playClick(1400);
                  setActiveTier(idx);
                }}
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative ${
                  isSelected
                    ? 'bg-[#15151a] border-[#c8a97e]/70 shadow-2xl scale-[1.01]'
                    : 'bg-[#101014] border-white/10 hover:border-white/25 opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[#f3efe6]">
                      {tier.gsm}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase border ${
                      isSelected
                        ? 'bg-[#c8a97e]/15 text-[#c8a97e] border-[#c8a97e]/40'
                        : 'bg-white/5 text-stone-400 border-white/10'
                    }`}>
                      {tier.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold uppercase tracking-tight text-[#f3efe6] mb-2">
                    {tier.title}
                  </h3>

                  <p className="text-xs text-stone-300/90 font-light leading-relaxed mb-6">
                    {tier.desc}
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  {tier.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-stone-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c8a97e] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                  {isSelected && onShopWeight && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                        onShopWeight(tier.gsm);
                      }}
                      className="mt-4 w-full py-2.5 rounded-xl bg-[#f3efe6] text-[#0a0a0c] hover:bg-[#c8a97e] text-[11px] font-mono font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Browse {tier.gsm} Pieces</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* The 3 Collar & Fit Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
          <div className="p-6 rounded-2xl bg-[#111115] border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c8a97e] mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold uppercase text-[#f3efe6] mb-1">Zero-Sag 3.2cm Collar</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Reinforced 1x1 high-tension ribbing with double-needle topstitch keeps the neckline structured wash after wash.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111115] border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c8a97e] mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold uppercase text-[#f3efe6] mb-1">Drop-Shoulder Boxy Cut</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Widened chest geometry with dropped shoulder seams yields an effortless, sculptural silhouette without clinging.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111115] border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c8a97e] mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold uppercase text-[#f3efe6] mb-1">Pre-Shrunk Bio Wash</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Organic enzyme bio-washing eliminates post-purchase shrinkage while creating a cool, velvet-peached surface.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
