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

// 3D One Piece Garment Colorway Variants
const GARMENT_VARIANTS = [
  {
    id: 'charcoal',
    name: 'Straw Hat Slate',
    colorHex: '#3c4048',
    gsm: '360 GSM',
    tag: '🏴‍☠️ STRAW HAT DROP',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'noir',
    name: 'Blackbeard Noir',
    colorHex: '#0c0d12',
    gsm: '360 GSM',
    tag: 'YONKO EDITION',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'bone',
    name: 'Gear 5 Cloud',
    colorHex: '#dedad3',
    gsm: '320 GSM',
    tag: '☁️ GEAR 5 WHITE',
    price: '$72.00',
    originalPrice: '$90.00'
  },
  {
    id: 'gomu',
    name: 'Gomu Gomu Violet',
    colorHex: '#231333',
    accentColor: '#a855f7',
    gsm: '340 GSM',
    tag: '🍇 DEVIL FRUIT',
    price: '$82.00',
    originalPrice: '$98.00'
  },
  {
    id: 'shanks',
    name: 'Shanks Crimson',
    colorHex: '#2a0e14',
    accentColor: '#e63946',
    gsm: '360 GSM',
    tag: '⚔️ CONQUEROR HAKI',
    price: '$85.00',
    originalPrice: '$105.00'
  }
];

const HOTSPOT_INFO = {
  collar: {
    label: 'Zero-Sag Collar Armor',
    spec: '3.2cm Heavy Ribbed Collar with internal herringbone stabilization tape—built for every Grand Line voyage.'
  },
  print: {
    label: 'Wanted Bounty HD Print',
    spec: 'Signature front chest wordmark & oversized high-density back artwork printed with anti-crack Japanese plastisol ink.'
  },
  shoulder: {
    label: 'Yonko Drop-Shoulder',
    spec: 'Engineered 4.5cm dropped armholes creating an imposing, emperor-grade oversized boxy drape.'
  },
  hem: {
    label: '360 GSM Haki Cotton',
    spec: 'Ring-spun long-staple cotton, double-needle blind hemmed for Armament Haki durability.'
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
      {/* 3D WebGL Grand Line Stage Container */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[1/1] rounded-3xl overflow-hidden bg-gradient-to-b from-[#0e1730]/90 via-[#0a1020]/95 to-[#070a14] manga-panel backdrop-blur-md">

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-widest text-[#f5b700] border border-[#f5b700]/45 shadow-lg flex items-center gap-1.5">
              <Box className="w-3 h-3 text-[#e63946] animate-pulse" />
              <span>3D GRAND LINE STAGE // 新世界</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#e63946]/20 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-[#ffd60a] border border-[#e63946]/40">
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
                  ? 'bg-[#f5b700] text-black border-[#f5b700] font-bold shadow-[0_0_14px_rgba(245,183,0,0.5)]'
                  : 'bg-black/60 text-slate-400 hover:text-white border-white/10 hover:border-white/30'
                }`}
              title="Toggle Auto 360° Rotation"
            >
              <RotateCw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
              <span>{isAutoRotating ? 'Auto Spin' : 'Paused'}</span>
            </button>
          </div>
        </div>

        {/* Ambient Treasure Gold & Haki Studio Glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${50 + Math.sin(rotationRad) * 25}% 40%, rgba(245, 183, 0, 0.22) 0%, rgba(230, 57, 70, 0.12) 50%, transparent 80%)`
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
                      ? 'bg-[#f5b700] text-black scale-125 shadow-[0_0_18px_rgba(245,183,0,0.9)]'
                      : 'bg-black/80 hover:bg-[#e63946] text-[#f5b700] hover:text-white border border-[#f5b700]/65 shadow-md'
                    }`}
                  aria-label={info.label}
                >
                  <span className="absolute -inset-1 rounded-full bg-[#f5b700]/30 animate-ping pointer-events-none" />
                  <span className="w-2 h-2 rounded-full bg-current" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Hotspot Info Card */}
        {activeHotspot && (
          <div
            className="absolute bottom-16 left-4 right-4 z-40 p-4 rounded-2xl bg-[#0c1222]/95 border border-[#f5b700]/55 shadow-2xl backdrop-blur-xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e63946]" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#f5b700]">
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
          <div className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#f5b700]/35 text-[10px] font-mono text-slate-300 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#f5b700] animate-spin" />
            <span>LOG POSE 360° ({currentDegrees}°)</span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={handleFlip}
              className="px-3 py-1.5 rounded-full bg-[#e63946]/25 hover:bg-[#e63946]/45 border border-[#f5b700]/45 text-white text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>{isFacingBack ? 'Front' : 'Back'}</span>
              <RotateCw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Variant Selector Bar */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-[#0c1222] border border-[#f5b700]/25 flex items-center justify-between gap-2 flex-wrap shadow-lg">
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
                    ? 'bg-[#e63946]/20 border-[#f5b700] text-white shadow-[0_0_14px_rgba(245,183,0,0.28)]'
                    : 'bg-transparent border-slate-800 text-slate-400 hover:border-[#38bdf8]/50 hover:text-slate-200'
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
          className="px-4 py-2 bg-[#f5b700] text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#ffd60a] transition-all flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_#e63946]"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inspect Fit</span>
        </button>
      </div>
    </div>
  );
}
