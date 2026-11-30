import React from 'react';
import { ArrowRight, Layers, ChevronDown } from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';
import GarmentStage3D from './GarmentStage3D';

export default function HeroSection({ onExplore, onOpenBuilder }) {
  const { playClick } = useSoundFX();

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-white/10 bg-[#0a0a0c]">
      {/* Architectural Background Grid & Editorial Lighting */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=2000&q=85"
          alt="SUKIA Heavyweight Apparel"
          className="w-full h-full object-cover object-top opacity-15 filter grayscale contrast-125 scale-105"
        />
        <div className="absolute inset-0 atelier-grid opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/85 to-[#0a0a0c]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#c8a97e]/14 via-transparent to-transparent" />
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Typography & CTAs (6 cols) */}
          <div className="lg:col-span-6 text-left">
            {/* Edition Index Pill */}
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#111115] border border-white/10 text-stone-300 text-[11px] font-mono tracking-[0.2em] uppercase mb-7 animate-fadeIn">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]" />
              <span>01 // ATELIER EXHIBITION</span>
              <span className="text-stone-600">•</span>
              <span className="text-[#c8a97e]">280–360 GSM</span>
            </div>

            {/* Editorial Contrast Headline (Sans + Italic Serif) */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.96] text-[#f3efe6] font-display mb-6">
              SCULPTED IN <br />
              <span className="font-editorial italic font-semibold normal-case text-5xl sm:text-7xl md:text-[5.25rem] tracking-normal shimmer-atelier block mt-1">
                Heavyweight Cotton.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-xl text-base sm:text-lg text-stone-300/90 font-light leading-relaxed mb-9 text-balance">
              Architectural boxy silhouettes milled from dense 280–360 GSM combed Portuguese and Japanese cotton. Engineered with zero-sag 3.2cm collars, dropped shoulders, and tactile mineral finishes.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                onClick={() => {
                  playClick();
                  onExplore();
                }}
                className="px-8 py-4 bg-[#f3efe6] text-[#0a0a0c] font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-[#c8a97e] hover:text-black transition-all shadow-xl flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => {
                  playClick();
                  if (onOpenBuilder) onOpenBuilder();
                }}
                className="px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] text-[#f3efe6] font-medium text-xs uppercase tracking-[0.2em] rounded-full border border-white/15 hover:border-[#c8a97e]/50 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#c8a97e]" />
                <span>Build 2-Tee Set (15% Off)</span>
              </button>
            </div>

            {/* Architectural Specification Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl pt-6 border-t border-white/10">
              <div className="p-3 rounded-xl bg-[#111115]/90 border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider">DENSITY</span>
                <span className="text-xs font-semibold text-[#f3efe6]">280–360 GSM</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111115]/90 border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider">NECKLINE</span>
                <span className="text-xs font-semibold text-[#f3efe6]">3.2cm Zero-Sag</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111115]/90 border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider">FIT PROFILE</span>
                <span className="text-xs font-semibold text-[#c8a97e]">Boxy Drop-Shoulder</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111115]/90 border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider">PRODUCTION</span>
                <span className="text-xs font-semibold text-[#f3efe6]">Small-Batch Run</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Garment Stage (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <GarmentStage3D onExplore={onExplore} />
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={onExplore}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-stone-500 hover:text-[#f3efe6] transition-colors flex flex-col items-center gap-1 cursor-pointer z-20 group"
        aria-label="Scroll down to collection"
      >
        <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-stone-400 group-hover:text-[#c8a97e] transition-colors">
          EXPLORE ARCHIVE
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-stone-400 group-hover:text-[#c8a97e] transition-colors" />
      </button>
    </section>
  );
}
