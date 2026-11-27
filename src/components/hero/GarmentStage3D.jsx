import React, { useState } from 'react';
import {
  RotateCw,
  Sparkles,
  Eye,
  Compass,
  X,
  Layers,
  Box
} from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';
import ThreeTShirtCanvas from './ThreeTShirtCanvas';

// 3D Anime Garment Colorway Variants
const GARMENT_VARIANTS = [
  {
    id: 'charcoal',
    name: 'Shinobi Slate',
    colorHex: '#3c4048',
    gsm: '360 GSM',
    tag: '⚔️ SHONEN DROP 01',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'noir',
    name: 'Akira Noir',
    colorHex: '#0c0d12',
    gsm: '360 GSM',
    tag: 'NEO-TOKYO 01',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'bone',
    name: 'Mecha Bone',
    colorHex: '#dedad3',
    gsm: '320 GSM',
    tag: 'EVA UNIT SPEC',
    price: '$72.00',
    originalPrice: '$90.00'
  },
  {
    id: 'sakura',
    name: 'Sakura Spirit',
    colorHex: '#2b1626',
    accentColor: '#ff2e93',
    gsm: '340 GSM',
    tag: '🌸 SAKURA EDITION',
    price: '$82.00',
    originalPrice: '$98.00'
  },
  {
    id: 'cyber',
    name: 'Cyber Shonen',
    colorHex: '#0d1b2a',
    accentColor: '#00e5ff',
    gsm: '360 GSM',
    tag: '⚡ CYBER ANIME',
    price: '$85.00',
    originalPrice: '$105.00'
  }
];

const HOTSPOT_INFO = {
  collar: {
    label: 'Zero-Sag Collar Armor',
    spec: '3.2cm Heavy Ribbed Collar with internal herringbone stabilization tape—built for daily anime convention & street wear.'
  },
  print: {
    label: 'Cel-Shaded HD Artwork',
    spec: 'Signature front Lunar script & oversized high-density back graphic printed with anti-crack Japanese plastisol ink.'
  },
  shoulder: {
    label: 'Shonen Drop-Shoulder',
    spec: 'Engineered 4.5cm dropped armholes creating a bold, manga-inspired oversized boxy drape.'
  },
  hem: {
    label: '360 GSM Combed Cotton',
    spec: 'Ring-spun long-staple cotton, double-needle blind hemmed for armor-grade structure.'
  }
};

export default function GarmentStage3D({ onExplore }) {
  const { playClick, playHover } = useSoundFX();

  const [activeVariant, setActiveVariant] = useState(GARMENT_VARIANTS[0]);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [rotationRad, setRotationRad] = useState(0);
  const [projectedHotspots, setProjectedHotspots] = useState([]);
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Flip 180 degrees
  const handleFlip = () => {
    playClick(1400, 0.04);
    setIsAutoRotating(false);
    setRotationRad((prev) => prev + Math.PI);
  };

  const currentDegrees = Math.round((((rotationRad * 180 / Math.PI) % 360) + 360) % 360);
  const isFacingBack = currentDegrees > 90 && currentDegrees < 270;

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center select-none">
      {/* 3D WebGL Anime Stage Container */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[1/1] rounded-3xl overflow-hidden bg-gradient-to-b from-[#13112b]/90 via-[#0b0a1c]/95 to-[#070711] manga-panel backdrop-blur-md">

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-widest text-[#00e5ff] border border-[#00e5ff]/40 shadow-lg flex items-center gap-1.5">
              <Box className="w-3 h-3 text-[#ff2e93] animate-pulse" />
              <span>3D ANIME STAGE // モデル</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#ff2e93]/15 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-[#ff85c0] border border-[#ff2e93]/35">
              {activeVariant.gsm}
            </span>
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              onClick={() => {
                playClick();
                setIsAutoRotating(!isAutoRotating);
              }}
              className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${isAutoRotating
                  ? 'bg-[#ff2e93] text-white border-[#ff2e93] font-bold shadow-[0_0_14px_rgba(255,46,147,0.5)]'
                  : 'bg-black/60 text-slate-400 hover:text-white border-white/10 hover:border-white/30'
                }`}
              title="Toggle Auto 360° Rotation"
            >
              <RotateCw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
              <span>{isAutoRotating ? 'Auto Spin' : 'Paused'}</span>
            </button>
          </div>
        </div>

        {/* Ambient Anime Studio Lighting Glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${50 + Math.sin(rotationRad) * 25}% 40%, rgba(255, 46, 147, 0.22) 0%, rgba(0, 229, 255, 0.1) 50%, transparent 80%)`
          }}
        />

        {/* Three.js 3D T-Shirt Canvas */}
        <div className="absolute inset-0 z-10">
          <ThreeTShirtCanvas
            colorway={activeVariant}
            isAutoRotating={isAutoRotating}
            rotationY={rotationRad}
            onRotateChange={setRotationRad}
            onHotspotsUpdate={setProjectedHotspots}
          />
        </div>

        {/* Real-time Projected 3D Specification Hotspot Pins */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {projectedHotspots.map((spot) => {
            if (!spot.visible) return null;
            const info = HOTSPOT_INFO[spot.id];
            if (!info) return null;
            const isSelected = activeHotspot?.id === spot.id;

            return (
              <div
                key={spot.id}
                className="absolute pointer-events-auto transition-transform duration-75"
                style={{
                  left: `${spot.x}px`,
                  top: `${spot.y}px`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playClick(1500, 0.03);
                    setActiveHotspot(isSelected ? null : { id: spot.id, ...info });
                  }}
                  onMouseEnter={playHover}
                  className={`group relative flex items-center justify-center w-6 h-6 rounded-full cursor-pointer transition-all duration-300 ${isSelected
                      ? 'bg-[#00e5ff] text-black scale-125 shadow-[0_0_18px_rgba(0,229,255,0.9)]'
                      : 'bg-black/80 hover:bg-[#ff2e93] text-[#00e5ff] hover:text-white border border-[#00e5ff]/60 shadow-md'
                    }`}
                  aria-label={info.label}
                >
                  <span className="absolute -inset-1 rounded-full bg-[#00e5ff]/30 animate-ping pointer-events-none" />
                  <span className="w-2 h-2 rounded-full bg-current" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Hotspot Info Card */}
        {activeHotspot && (
          <div
            className="absolute bottom-16 left-4 right-4 z-40 p-4 rounded-2xl bg-[#0d0d1d]/95 border border-[#00e5ff]/50 shadow-2xl backdrop-blur-xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff2e93]" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#00e5ff]">
                    {activeHotspot.label}
                  </h4>
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {activeHotspot.spec}
                </p>
              </div>
              <button
                onClick={() => setActiveHotspot(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Interactive Drag Hint & Controls */}
        <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#ff2e93]/30 text-[10px] font-mono text-slate-300 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#00e5ff] animate-spin" />
            <span>DRAG 3D MODEL 360° ({currentDegrees}°)</span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={handleFlip}
              className="px-3 py-1.5 rounded-full bg-[#ff2e93]/20 hover:bg-[#ff2e93]/35 border border-[#ff2e93]/50 text-white text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>{isFacingBack ? 'Front' : 'Back'}</span>
              <RotateCw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Variant Selector Bar */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-[#0d0d1d] border border-[#ff2e93]/25 flex items-center justify-between gap-2 flex-wrap shadow-lg">
        {/* Colorway Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {GARMENT_VARIANTS.map((variant) => {
            const isSelected = activeVariant.id === variant.id;
            return (
              <button
                key={variant.id}
                onClick={() => {
                  playClick();
                  setActiveVariant(variant);
                }}
                onMouseEnter={playHover}
                className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${isSelected
                    ? 'bg-[#ff2e93]/15 border-[#ff2e93] text-white shadow-[0_0_14px_rgba(255,46,147,0.3)]'
                    : 'bg-transparent border-slate-800 text-slate-400 hover:border-[#00e5ff]/50 hover:text-slate-200'
                  }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                  style={{ backgroundColor: variant.colorHex }}
                />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">
                  {variant.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Inspect Button */}
        <button
          onClick={() => {
            playClick();
            if (onExplore) onExplore();
          }}
          className="px-4 py-2 bg-[#00e5ff] text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white transition-all flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_#ff2e93]"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inspect Fit</span>
        </button>
      </div>
    </div>
  );
}
