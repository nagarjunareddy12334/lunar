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
    <section id="craftsmanship" className="py-24 bg-[#070711] border-b border-[#ff2e93]/20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-96 max-w-full h-96 bg-[#ff2e93]/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 max-w-full h-96 bg-[#00e5ff]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-light text-[#00e5ff] text-xs font-mono tracking-widest uppercase mb-3">
            <Compass className="w-3.5 h-3.5 text-[#ff2e93]" />
            <span>ANIME LORE &amp; CRAFTSMANSHIP // 職人技</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display mb-4">
            CRAFTED LIKE A <span className="shimmer-anime">MASTERWORK OVA</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
            Every SUKIA piece fuses Akihabara visual storytelling, cel-shaded screenprint precision, and ultra-dense Japanese-inspired cotton tailoring. Zero mass production—only numbered seasonal arcs.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left Imagery with Click-to-Colorize (Manga Ink -> Full Color Anime) */}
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
                aria-label={isColorized ? 'Click to switch to Manga Ink mode' : 'Click to unleash Full Color Anime mode'}
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
                  alt="SUKIA Anime Craftsmanship"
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
                    background: 'linear-gradient(135deg, rgba(255,46,147,0.12) 0%, transparent 50%, rgba(0,229,255,0.1) 100%)',
                  }}
                />

                {/* Click hint overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 pointer-events-none"
                  style={{ opacity: isColorized ? 0 : 1 }}
                >
                  <div className="px-5 py-2.5 rounded-xl bg-black/75 backdrop-blur-md border border-[#ff2e93]/50 flex items-center gap-2.5 shadow-[4px_4px_0px_#00e5ff]">
                    <span className="w-2 h-2 rounded-full bg-[#ff2e93] animate-pulse" />
                    <span className="text-[11px] font-mono text-white uppercase tracking-widest">
                      MANGA INK → TAP FOR ANIME COLOR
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
                  <div className="px-3 py-1.5 rounded-lg bg-[#00e5ff]/20 backdrop-blur-md border border-[#00e5ff]/50 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
                    <span className="text-[10px] font-mono text-[#00e5ff] uppercase tracking-widest font-bold">
                      Full Color Anime
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-[#ff2e93]/30 pointer-events-none">
                  <span className="text-[10px] font-mono text-[#ff85c0] uppercase tracking-widest block mb-1">
                    SHONEN ARMOR SPECIFICATION
                  </span>
                  <h4 className="text-sm font-bold text-white uppercase font-display">
                    360 GSM Double-Knit &amp; Anti-Crack Cel Screenprint
                  </h4>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Philosophy & Spec Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white font-display">
                The 0.01% Otaku Standard
              </h3>
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Fast-fashion merch fades and cracks after two washes. SUKIA constructs collector-grade anime garments built like daily armor—preserving crisp cel-shaded linework and heavy boxy drape for years.
              </p>
            </div>

            {/* Spec Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#ff2e93]/50 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#ff2e93] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">High-Density Cel Plastisol</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Multi-layer cured Japanese ink technology renders razor-sharp anime linework and vibrant sakura/cyan neon tones that never crack.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#00e5ff]/50 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#00e5ff] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">3.2cm Zero-Sag Collar Armor</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    High-tension ribbed necklines reinforced with herringbone shoulder tape stay locked in place wash after wash.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-[#ffd600]/50 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#ffd600] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-white uppercase">Zero-Runoff Mineral Dyeing</h5>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Closed-loop botanical and mineral washes deliver authentic 90s OVA vintage fades with zero toxic runoff.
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
                <div className="p-6 rounded-2xl glass-panel border border-slate-800/80 hover:border-[#ff2e93]/50 transition-all duration-300 group h-full flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#070711] border border-[#00e5ff]/35 flex items-center justify-center text-[#00e5ff] mb-4 group-hover:scale-115 transition-transform">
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

