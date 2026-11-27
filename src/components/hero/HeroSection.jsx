import React from 'react';
import { ArrowRight, Sparkles, Layers, ChevronDown } from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';
import GarmentStage3D from './GarmentStage3D';

export default function HeroSection({ onExplore, onSelectCategory }) {
  const { playClick } = useSoundFX();

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-[#f5b700]/25 bg-[#070a14]">
      {/* Background Ambience, Manga Halftone & Speedlines */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=2000&q=85"
          alt="SUKIA One Piece Streetwear T-Shirts"
          className="w-full h-full object-cover object-top opacity-15 filter grayscale contrast-125 scale-105"
        />
        <div className="absolute inset-0 manga-halftone opacity-55" />
        <div className="absolute inset-0 anime-speedlines opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-[#070a14]/85 to-[#070a14]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#e63946]/20 via-[#f5b700]/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#00b4d8]/15 via-transparent to-transparent" />
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: One Piece Typography & CTAs (6 cols) */}
          <div className="lg:col-span-6 text-left">
            {/* Wanted Bounty & Straw Hat Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="funk-sticker inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md bg-[#e63946] text-white text-[11px] font-black uppercase tracking-wider -rotate-2 hover:rotate-0 transition-transform select-none border border-[#f5b700]/50">
                <Sparkles className="w-3.5 h-3.5 text-[#f5b700]" />
                <span>🏴‍☠️ STRAW HAT ATELIER // 麦わら</span>
              </span>
              <span className="funk-sticker inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md bg-[#f5b700] text-black text-[11px] font-black uppercase tracking-wider rotate-2 hover:rotate-0 transition-transform select-none border border-black/25">
                <span>☀️ GEAR 5 • 360 GSM ARMOR</span>
              </span>
            </div>

            {/* Live Bounty Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0c1222]/90 border border-[#f5b700]/45 text-[#f5b700] text-xs font-mono tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(245,183,0,0.18)] animate-fadeIn">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e63946] opacity-85"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e63946]"></span>
              </span>
              <span>BOUNTY 3,000,000,000 ฿ // NEW WORLD</span>
              <span className="text-slate-500">•</span>
              <span className="text-[#38bdf8] font-normal">新世界編</span>
            </div>

            {/* Kinetic One Piece Shimmer Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white font-display mb-5">
              SAIL THE GRAND LINE <br />
              <span className="shimmer-onepiece">ONE PIECE DROP.</span>
            </h1>

            {/* Japanese Subtitle Accent */}
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[2px] w-10 bg-gradient-to-r from-[#e63946] to-[#f5b700]" />
              <span className="text-xs font-mono tracking-[0.25em] text-[#f5b700] uppercase">
                海賊王に俺はなる // EAST BLUE TO EGGHEAD ISLAND
              </span>
            </div>

            {/* Subtitle */}
            <p className="max-w-xl text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-8 text-balance">
              Sculptural Yonko boxy silhouettes crafted with Armament Haki 280–360 GSM combed cotton. Featuring zero-sag collars, drop-shoulder armor cuts, and high-density Gear 5, Jolly Roger &amp; Wanted Bounty prints.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-12">
              <button
                onClick={() => {
                  playClick();
                  onExplore();
                }}
                className="px-8 py-4 bg-[#e63946] text-white font-extrabold text-xs uppercase tracking-[0.2em] rounded-xl border border-[#f5b700]/45 shadow-[4px_4px_0px_#f5b700] hover:bg-[#ff4757] hover:shadow-[6px_6px_0px_#f5b700] transition-all flex items-center justify-center gap-3 cursor-pointer group transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Claim Bounty Drop</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </button>

              <button
                onClick={() => {
                  playClick();
                  if (onSelectCategory) onSelectCategory('graphic');
                  onExplore();
                }}
                className="px-8 py-4 bg-[#0c1222]/90 hover:bg-[#131c33] text-slate-100 hover:text-white font-semibold text-xs uppercase tracking-[0.2em] rounded-xl border border-[#38bdf8]/45 shadow-[4px_4px_0px_rgba(230,57,70,0.45)] hover:border-[#f5b700] transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <Layers className="w-4 h-4 text-[#f5b700]" />
                <span>Yonko &amp; Haki Fits</span>
              </button>
            </div>

            {/* Feature Highlights Spec Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl pt-6 border-t border-[#f5b700]/20">
              <div className="p-3 rounded-xl bg-[#0c1222]/85 border border-slate-800 hover:border-[#f5b700]/60 transition-colors">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">COTTON HAKI</span>
                <span className="text-xs font-semibold text-white">280–360 GSM</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0c1222]/85 border border-slate-800 hover:border-[#e63946]/60 transition-colors">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">COLLAR ARMOR</span>
                <span className="text-xs font-semibold text-white">3.2cm Zero-Sag</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0c1222]/85 border border-slate-800 hover:border-[#f5b700]/60 transition-colors">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">SILHOUETTE</span>
                <span className="text-xs font-semibold text-[#f5b700]">Yonko Boxy</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0c1222]/85 border border-slate-800 hover:border-[#38bdf8]/60 transition-colors">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">ARC EDITION</span>
                <span className="text-xs font-semibold text-[#38bdf8]">New World</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Grand Line Stage (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <GarmentStage3D onExplore={onExplore} />
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={onExplore}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 hover:text-[#f5b700] transition-colors flex flex-col items-center gap-1 cursor-pointer z-20 group"
        aria-label="Scroll down to collection"
      >
        <span className="text-[9px] font-mono tracking-widest uppercase text-slate-400 group-hover:text-[#f5b700] transition-colors">
          EXPLORE GRAND LINE ARCHIVE
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#e63946] group-hover:text-[#f5b700] transition-colors" />
      </button>
    </section>
  );
}
