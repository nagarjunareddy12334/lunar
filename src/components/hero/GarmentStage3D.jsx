import React, { useState } from 'react';
import {
  RotateCw,
  Eye,
  Compass,
  X,
  Box
} from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';
import ThreeTShirtCanvas from './ThreeTShirtCanvas';

const GARMENT_VARIANTS = [
  {
    id: 'charcoal',
    name: 'Washed Charcoal',
    colorHex: '#3c4048',
    gsm: '360 GSM',
    tag: 'ATELIER ARCHIVE',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'noir',
    name: 'Obsidian Noir',
    colorHex: '#0c0d10',
    gsm: '360 GSM',
    tag: 'CORE EDITION',
    price: '$78.00',
    originalPrice: '$95.00'
  },
  {
    id: 'bone',
    name: 'Raw Ecru',
    colorHex: '#dedad3',
    gsm: '320 GSM',
    tag: 'UNBLEACHED',
    price: '$72.00',
    originalPrice: '$90.00'
  },
  {
    id: 'sage',
    name: 'Mineral Sage',
    colorHex: '#3f4a41',
    accentColor: '#c8a97e',
    gsm: '340 GSM',
    tag: 'BOTANICAL DYE',
    price: '$76.00',
    originalPrice: '$94.00'
  },
  {
    id: 'espresso',
    name: 'Espresso Clay',
    colorHex: '#2b201b',
    accentColor: '#c8a97e',
    gsm: '360 GSM',
    tag: 'LIMITED RUN',
    price: '$82.00',
    originalPrice: '$98.00'
  }
];

const HOTSPOT_INFO = {
  collar: {
    label: 'Zero-Sag 3.2cm Collar',
    spec: 'High-tension 1x1 ribbed neckline with internal herringbone stabilization tape—prevents stretching wash after wash.'
  },
  print: {
    label: 'High-Density Atelier Print',
    spec: 'Signature tonal chest script & architectural back graphic cured with anti-crack plastisol ink.'
  },
  shoulder: {
    label: 'Drop-Shoulder Silhouette',
    spec: 'Engineered 4.5cm dropped armholes creating an effortless, structured boxy drape.'
  },
  hem: {
    label: '360 GSM Combed Cotton',
    spec: 'Ring-spun long-staple cotton, double-needle blind hemmed for lasting dimensional stability.'
  }
};

export default function GarmentStage3D({ onExplore }) {
  const { playClick, playHover } = useSoundFX();

  const [activeVariant, setActiveVariant] = useState(GARMENT_VARIANTS[0]);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [rotationRad, setRotationRad] = useState(0);
  const [projectedHotspots, setProjectedHotspots] = useState([]);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const handleFlip = () => {
    playClick(1400, 0.04);
    setIsAutoRotating(false);
    setRotationRad((prev) => prev + Math.PI);
  };

  const currentDegrees = Math.round((((rotationRad * 180 / Math.PI) % 360) + 360) % 360);
  const isFacingBack = currentDegrees > 90 && currentDegrees < 270;

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center select-none">
      {/* 3D WebGL Gallery Stage Container */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[1/1] rounded-3xl overflow-hidden bg-gradient-to-b from-[#16161b]/95 via-[#101014]/95 to-[#0a0a0c] atelier-card-accent backdrop-blur-md">

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono font-semibold uppercase tracking-widest text-[#c8a97e] border border-[#c8a97e]/35 flex items-center gap-1.5">
              <Box className="w-3 h-3 text-[#c8a97e]" />
              <span>3D GARMENT STUDY</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-white/5 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-stone-300 border border-white/10">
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
                ? 'bg-[#c8a97e] text-black border-[#c8a97e] font-bold shadow-[0_0_12px_rgba(200,169,126,0.3)]'
                : 'bg-black/60 text-stone-400 hover:text-white border-white/10 hover:border-white/30'
                }`}
              title="Toggle Auto 360° Rotation"
            >
              <RotateCw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
              <span>{isAutoRotating ? 'Auto Spin' : 'Paused'}</span>
            </button>
          </div>
        </div>

        {/* Ambient Studio Spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${50 + Math.sin(rotationRad) * 25}% 40%, rgba(200, 169, 126, 0.16) 0%, rgba(243, 239, 230, 0.05) 50%, transparent 80%)`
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

        {/* Projected 3D Specification Hotspot Pins */}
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
                    ? 'bg-[#c8a97e] text-black scale-125 shadow-[0_0_16px_rgba(200,169,126,0.8)]'
                    : 'bg-black/80 hover:bg-[#c8a97e] text-[#c8a97e] hover:text-black border border-[#c8a97e]/60 shadow-md'
                    }`}
                  aria-label={info.label}
                >
                  <span className="absolute -inset-1 rounded-full bg-[#c8a97e]/25 animate-ping pointer-events-none" />
                  <span className="w-2 h-2 rounded-full bg-current" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Hotspot Info Card */}
        {activeHotspot && (
          <div
            className="absolute bottom-16 left-4 right-4 z-40 p-4 rounded-2xl bg-[#111115]/95 border border-[#c8a97e]/45 shadow-2xl backdrop-blur-xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#c8a97e]" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#c8a97e]">
                    {activeHotspot.label}
                  </h4>
                </div>
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  {activeHotspot.spec}
                </p>
              </div>
              <button
                onClick={() => setActiveHotspot(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Interactive Drag Hint & Controls */}
        <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-stone-300 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#c8a97e]" />
            <span>DRAG TO ROTATE 360° ({currentDegrees}°)</span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={handleFlip}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#f3efe6] text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>{isFacingBack ? 'Front' : 'Back'}</span>
              <RotateCw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Variant Selector Bar */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-[#111115] border border-white/10 flex items-center justify-between gap-2 flex-wrap shadow-lg">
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
                  ? 'bg-white/10 border-[#c8a97e] text-[#f3efe6]'
                  : 'bg-transparent border-white/10 text-stone-400 hover:border-white/25 hover:text-stone-200'
                  }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                  style={{ backgroundColor: variant.colorHex }}
                />
                <span className="text-[11px] font-mono uppercase tracking-wider font-medium">
                  {variant.name}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => {
            playClick();
            if (onExplore) onExplore();
          }}
          className="px-4 py-2 bg-[#f3efe6] text-[#0a0a0c] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#c8a97e] transition-all flex items-center gap-2 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inspect Fit</span>
        </button>
      </div>
    </div>
  );
}
