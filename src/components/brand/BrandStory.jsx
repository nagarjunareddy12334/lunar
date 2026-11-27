import React, { useState } from 'react';
import { Shield, Sparkles, Leaf, Truck, Compass, CheckCircle2 } from 'lucide-react';
import { BRAND_VALUES } from '../../data/products';
import TiltCard from '../ui/TiltCard';
import { useSoundFX } from '../../hooks/useSoundFX';

export default function BrandStory() {
  const { playClick, playHover } = useSoundFX();
  const [isColorized, setIsColorized] = useState(false);

  const iconMap = {
    Shield: Shield,
    Sparkles: Sparkles,
    Leaf: Leaf,
    Truck: Truck,
  };

  const handleImageClick = () => {
    playClick();
    setIsColorized((prev) => !prev);
  };

  return (
    <section id="craftsmanship" className="py-24 bg-[#070a14] border-b border-[#f5b700]/20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-96 max-w-full h-96 bg-[#e63946]/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 max-w-full h-96 bg-[#f5b700]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-light text-[#f5b700] text-xs font-mono tracking-widest uppercase mb-3">
            <Compass className="w-3.5 h-3.5 text-[#e63946]" />
            <span>GRAND LINE LORE &amp; CRAFTSMANSHIP // 職人技</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display mb-4">
            FORGED FOR <span className="shimmer-onepiece">THE NEW WORLD</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
            Every SUKIA One Piece garment channels Wano-level craftsmanship, cel-shaded bounty poster screenprinting, and Armament Haki 360 GSM cotton engineering. Zero mass production—only numbered Grand Line arcs.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left Imagery with Click-to-Colorize (Manga Ink -> Gear 5 Full Color) */}
          <div className="lg:col-span-6 relative">
            <TiltCard maxTilt={4} scale={1.01}>
              <div
                className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-panel manga-panel group cursor-pointer"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  handleImageClick();
                }}
                onMouseEnter={playHover}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleImageClick(); }}
                aria-label={isColorized ? 'Click to switch to Manga Ink mode' : 'Click to awaken Gear 5 Full Color'}
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
                  alt="SUKIA One Piece Craftsmanship"
                  className="w-full h-full object-cover transition-all duration-1000 ease-out"
                  style={{
                    filter: isColorized
                      ? 'grayscale(0%) contrast(105%) saturate(135%)'
                      : 'grayscale(100%) contrast(135%) saturate(0%)',
                    transform: isColorized ? 'scale(1.05)' : 'scale(1)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                {/* Color reveal shimmer overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
                  style={{
                    opacity: isColorized ? 0 : 1,
                    background: 'linear-gradient(135deg, rgba(245,183,0,0.12) 0%, transparent 50%, rgba(230,57,70,0.12) 100%)',
                  }}
                />

                {/* Click hint overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 pointer-events-none"
                  style={{ opacity: isColorized ? 0 : 1 }}
                >
                  <div className="px-5 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-[#f5b700]/60 flex items-center gap-2.5 shadow-[4px_4px_0px_#e63946]">
                    <span className="w-2 h-2 rounded-full bg-[#f5b700] animate-pulse" />
                    <span className="text-[11px] font-mono text-white uppercase tracking-widest">
                      MANGA INK → TAP TO AWAKEN COLOR
                    </span>
                  </div>
                </div>

                {/* Colorized state badge */}
                <div
                  className="absolute top-4 right-4 z-20 transition-all duration-700 pointer-events-none"
                  style={{
                    opacity: isColorized ? 1 : 0,
                    transform: isColorized ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.9)',
                  }}
                >
                  <div className="px-3 py-1.5 rounded-lg bg-[#f5b700]/20 backdrop-blur-md border border-[#f5b700]/55 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#f5b700]" />
                    <span className="text-[10px] font-mono text-[#ffd60a] uppercase tracking-widest font-bold">
                      Gear 5 Awakened
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-[#f5b700]/35 pointer-events-none">
                  <span className="text-[10px] font-mono text-[#f5b700] uppercase tracking-widest block mb-1">
                    ARMAMENT HAKI SPECIFICATION
                  </span>
                  <h4 className="text-sm font-bold text-white uppercase font-display">
                    360 GSM Double-Knit &amp; Anti-Crack Bounty Screenprint
                  </h4>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Philosophy & Spec Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white font-display">
                Built For The Pirate King&apos;s Crew
              </h3>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Ordinary anime tees peel and warp after two washes. SUKIA constructs collector-grade One Piece garments built like Yonko armor—preserving crisp Wanted Poster ink and heavy boxy drape across every voyage.
              </p>
            </div>

            {/* Spec Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#f5b700]/55 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#f5b700] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">High-Density Bounty Plastisol</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Multi-layer cured ink technology renders razor-sharp One Piece manga linework, Devil Fruit swirls, and metallic gold foil that never crack.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#e63946]/55 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#e63946] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">3.2cm Zero-Sag Collar Armor</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    High-tension ribbed necklines reinforced with herringbone shoulder tape stay locked in place wash after wash.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#38bdf8]/55 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#38bdf8] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">East Blue Mineral Dyeing</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Closed-loop botanical and mineral washes deliver authentic 1999 East Blue vintage fades with zero toxic runoff.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid with 3D Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_VALUES.map((item, index) => {
            const IconComp = iconMap[item.icon] || Shield;
            return (
              <TiltCard key={index} maxTilt={6} scale={1.03}>
                <div className="p-6 rounded-2xl glass-panel border border-slate-800/80 hover:border-[#f5b700]/55 transition-all duration-300 group h-full flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#070a14] border border-[#f5b700]/40 flex items-center justify-center text-[#f5b700] mb-4 group-hover:scale-115 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-mono">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

