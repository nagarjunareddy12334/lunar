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
    <section id="craftsmanship" className="py-24 bg-[#0a0a0c] border-b border-white/10 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 max-w-full h-96 bg-[#c8a97e]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-light text-[#c8a97e] text-[11px] font-mono tracking-widest uppercase mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>08 // MATERIALS &amp; ATELIER CRAFT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f3efe6] font-display mb-4">
            BUILT FOR{' '}
            <span className="font-editorial italic font-semibold normal-case text-4xl sm:text-6xl shimmer-atelier">
              Longevity &amp; Form
            </span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed">
            Every SUKIA garment sits at the intersection of structured tailoring, tactile heavyweight cotton milling, and restrained modern design. We reject disposable seasonal fashion in favor of numbered small-batch runs.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left Imagery with Click-to-Colorize */}
          <div className="lg:col-span-6 relative">
            <TiltCard maxTilt={4} scale={1.01}>
              <div
                className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl group cursor-pointer"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  handleImageClick();
                }}
                onMouseEnter={playHover}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleImageClick(); }}
                aria-label={isColorized ? 'Click to revert to monochrome' : 'Click to reveal full color'}
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
                  alt="SUKIA Material Craftsmanship"
                  className="w-full h-full object-cover transition-all duration-1000 ease-out"
                  style={{
                    filter: isColorized
                      ? 'grayscale(0%) contrast(102%) saturate(110%)'
                      : 'grayscale(100%) contrast(120%) saturate(0%)',
                    transform: isColorized ? 'scale(1.04)' : 'scale(1)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 pointer-events-none"
                  style={{ opacity: isColorized ? 0 : 1 }}
                >
                  <div className="px-5 py-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 flex items-center gap-2.5 shadow-2xl">
                    <span className="w-2 h-2 rounded-full bg-[#c8a97e] animate-pulse" />
                    <span className="text-[11px] font-mono text-[#f3efe6] uppercase tracking-widest">
                      Click to reveal in color
                    </span>
                  </div>
                </div>

                <div
                  className="absolute top-4 right-4 z-20 transition-all duration-700 pointer-events-none"
                  style={{
                    opacity: isColorized ? 1 : 0,
                    transform: isColorized ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.9)',
                  }}
                >
                  <div className="px-3 py-1.5 rounded-lg bg-[#c8a97e]/20 backdrop-blur-md border border-[#c8a97e]/45 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#c8a97e]" />
                    <span className="text-[10px] font-mono text-[#c8a97e] uppercase tracking-widest font-bold">
                      Editorial Color
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-white/10 pointer-events-none">
                  <span className="text-[10px] font-mono text-[#c8a97e] uppercase tracking-widest block mb-1">
                    TEXTILE SPECIFICATION
                  </span>
                  <h4 className="text-sm font-bold text-[#f3efe6] uppercase font-display">
                    Long-Staple Combed Cotton &amp; Double-Knit Interlock
                  </h4>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Philosophy & Spec Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#f3efe6] font-display">
                The Heavyweight Standard
              </h3>
              <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed">
                Standard tees lose collar tension and drape after a handful of washes. SUKIA patterns every silhouette from 280–360 GSM combed cotton so the garment holds its architectural line for years.
              </p>
            </div>

            {/* Spec Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl glass-panel border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#c8a97e] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-[#f3efe6] uppercase">High-Density Anti-Crack Inks</h5>
                  <p className="text-xs text-stone-400 font-light mt-0.5">
                    Water-based discharge and high-density plastisol prints stay crisp without stiff plastic handfeel.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl glass-panel border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#c8a97e] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-[#f3efe6] uppercase">3.2cm Zero-Sag Collar Construction</h5>
                  <p className="text-xs text-stone-400 font-light mt-0.5">
                    Reinforced high-rib necklines with interior herringbone taping eliminate bacon-neck deformation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl glass-panel border border-white/10 hover:border-[#c8a97e]/40 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-[#c8a97e] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-mono font-bold text-[#f3efe6] uppercase">Closed-Loop Mineral Dyeing</h5>
                  <p className="text-xs text-stone-400 font-light mt-0.5">
                    Botanical and mineral pigment washes deliver rich tonal depth with zero toxic water runoff.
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
                <div className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-[#c8a97e]/40 transition-all duration-300 group h-full flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0a0a0c] border border-white/10 flex items-center justify-center text-[#c8a97e] mb-4 group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-[#f3efe6] uppercase tracking-wider mb-2 font-mono">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-400 font-light leading-relaxed">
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
