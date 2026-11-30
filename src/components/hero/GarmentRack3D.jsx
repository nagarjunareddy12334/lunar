import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Layers
} from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const RACK_ITEMS = [
  {
    id: 'lunar-tee-01',
    name: 'ATELIER ARCHIVE GRAPHIC TEE',
    color: 'Obsidian Black',
    gsm: '320 GSM',
    price: 68,
    originalPrice: 85,
    tag: 'COLLECTION 04',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85',
    category: 'Graphic',
    spec: '320 GSM Portuguese Combed Cotton • High-Density Chest & Back Print'
  },
  {
    id: 'lunar-tee-02',
    name: 'ARCHITECTURAL BOXY HEAVY TEE',
    color: 'Washed Slate',
    gsm: '340 GSM',
    price: 74,
    originalPrice: 92,
    tag: 'SIGNATURE CUT',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=85',
    category: 'Minimal',
    spec: 'Drop-Shoulder Boxy Silhouette • 3.5cm Heavyweight Ribbed Collar'
  },
  {
    id: 'lunar-tee-03',
    name: 'MINERAL WASH VINTAGE TEE',
    color: 'Charcoal Patina',
    gsm: '290 GSM',
    price: 72,
    originalPrice: 90,
    tag: 'ONE-OF-ONE WASH',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=85',
    category: 'Vintage',
    spec: '4-Stage Enzyme Stone Wash • Relaxed Vintage Armhole Drape'
  },
  {
    id: 'lunar-tee-04',
    name: 'MONOLITH 360 GSM INTERLOCK',
    color: 'Raw Ecru',
    gsm: '360 GSM',
    price: 78,
    originalPrice: 96,
    tag: 'ULTRA HEAVYWEIGHT',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=85',
    category: 'Minimal',
    spec: 'Double-Knit Interlock Cotton • Zero Transparency & Tailored Structure'
  },
  {
    id: 'lunar-tee-05',
    name: 'STUDIO RAW-HEM OVERSIZED',
    color: 'Carbon Noir',
    gsm: '300 GSM',
    price: 66,
    originalPrice: 82,
    tag: 'LIMITED RUN',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=85',
    category: 'Oversized',
    spec: 'Deconstructed Raw Sleeve & Hem • Pre-Shrunk Bio-Polished Finish'
  }
];

export default function GarmentRack3D({ onExplore }) {
  const { playClick, playHover } = useSoundFX();
  const { addToCart, setIsCartOpen } = useCart();
  const { addToast } = useToast();

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const nextItem = () => {
    playClick(1300, 0.03);
    setActiveIndex((prev) => (prev + 1) % RACK_ITEMS.length);
  };

  const prevItem = () => {
    playClick(1300, 0.03);
    setActiveIndex((prev) => (prev - 1 + RACK_ITEMS.length) % RACK_ITEMS.length);
  };

  const currentItem = RACK_ITEMS[activeIndex];

  const handleQuickAdd = (item) => {
    playClick(1600, 0.05);
    addToCart(
      {
        id: item.id,
        name: item.name,
        price: item.price,
        images: [item.image],
        category: item.category
      },
      'L',
      item.color
    );
    addToast(`Added ${item.name} (Size L) to bag`, 'success');
    setIsCartOpen(true);
  };

  return (
    <section className="relative py-20 bg-[#08080a] border-b border-white/10 overflow-hidden">
      {/* Background Ambience & Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c8a97e]/10 via-stone-900/10 to-transparent blur-3xl opacity-60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#c8a97e] text-[10px] font-mono uppercase tracking-widest mb-3">
              <Sparkles className="w-3 h-3 text-[#c8a97e]" />
              <span>03 // BOUTIQUE ARCHIVE RAIL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#f3efe6] font-display">
              THE STUDIO{' '}
              <span className="font-editorial italic font-semibold normal-case text-4xl sm:text-5xl text-[#c8a97e]">
                Garment Rail
              </span>
            </h2>
            <p className="text-sm sm:text-base text-stone-400 font-light mt-2 max-w-lg">
              Inspect hanging silhouettes in 3D perspective. Milled in 280 to 360 GSM combed cotton in numbered small-batch releases.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevItem}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white border border-white/10 hover:border-white/25 transition-all cursor-pointer"
              aria-label="Previous Garment"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-xs text-stone-400">
              <strong className="text-[#f3efe6]">0{activeIndex + 1}</strong> / 0{RACK_ITEMS.length}
            </span>
            <button
              onClick={nextItem}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white border border-white/10 hover:border-white/25 transition-all cursor-pointer"
              aria-label="Next Garment"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Clothing Rack Visual Construction */}
        <div className="relative w-full pt-8 pb-12">
          {/* Top Brushed Steel Rail */}
          <div className="relative w-full h-3 rounded-full bg-gradient-to-r from-stone-800 via-stone-500 to-stone-800 shadow-[0_4px_15px_rgba(0,0,0,0.8)] border-y border-white/20 mb-8 z-20">
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full pointer-events-none" />
          </div>

          {/* 3D Hanging Garments Container */}
          <div
            className="relative min-h-[460px] sm:min-h-[500px] flex items-center justify-center"
            style={{ perspective: '1400px' }}
          >
            {RACK_ITEMS.map((item, idx) => {
              const offset = idx - activeIndex;
              const isCenter = offset === 0;
              const isHovered = hoveredIndex === idx;

              const translateX = offset * 220;
              const translateZ = -Math.abs(offset) * 160;
              const rotateY = offset * -18;
              const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.25;
              const scale = isCenter ? 1.05 : 0.9 - Math.abs(offset) * 0.05;
              const zIndex = 30 - Math.abs(offset) * 5;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    playClick();
                    setActiveIndex(idx);
                  }}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredIndex(idx);
                  }}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="absolute transition-all duration-500 ease-out cursor-pointer select-none"
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) rotateZ(${isHovered ? (offset >= 0 ? 2 : -2) : 0}deg) scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                    pointerEvents: Math.abs(offset) > 2 ? 'none' : 'auto'
                  }}
                >
                  {/* Hanger Graphic */}
                  <div className="flex flex-col items-center">
                    <div className="w-5 h-7 border-t-2 border-r-2 border-stone-400 rounded-tr-full -mb-1 transform -rotate-12 pointer-events-none" />
                    <div className="w-36 h-2 rounded-full bg-[#1a1a1f] border border-stone-600 shadow-md pointer-events-none" />
                  </div>

                  {/* Garment Card */}
                  <div className={`relative w-[260px] sm:w-[300px] rounded-3xl overflow-hidden bg-[#111115] border transition-all duration-300 shadow-2xl mt-1 ${
                    isCenter
                      ? 'border-[#c8a97e]/65 shadow-[0_20px_50px_rgba(0,0,0,0.9)]'
                      : 'border-white/10 hover:border-white/25 opacity-90'
                  }`}>
                    {/* Tag Badge */}
                    <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-[#f3efe6] border border-white/15 font-semibold">
                        {item.tag}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#c8a97e]/20 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-[#c8a97e] border border-[#c8a97e]/35">
                        {item.gsm}
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0c]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                        draggable="false"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Garment Meta */}
                    <div className="p-4 bg-[#111115]">
                      <span className="text-[10px] font-mono uppercase text-[#c8a97e] tracking-wider">
                        {item.color}
                      </span>
                      <h3 className="text-sm font-bold text-[#f3efe6] uppercase tracking-tight truncate mt-0.5">
                        {item.name}
                      </h3>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                        <div>
                          <span className="text-sm font-mono font-bold text-[#f3efe6]">${item.price}.00</span>
                          <span className="text-xs font-mono text-stone-500 line-through ml-2">${item.originalPrice}.00</span>
                        </div>

                        {isCenter && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickAdd(item);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#f3efe6] hover:bg-[#c8a97e] text-[#0a0a0c] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Bag</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Garment Spec Banner */}
        <div className="mt-8 p-6 rounded-3xl bg-[#111115] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-[#c8a97e]/40 flex items-center justify-center text-[#c8a97e] shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#c8a97e]">
                  GARMENT SPEC // {currentItem.name}
                </span>
                <span className="text-stone-600">•</span>
                <span className="text-xs font-mono text-stone-400">{currentItem.gsm}</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 font-light mt-1">
                {currentItem.spec}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => {
                playClick();
                handleQuickAdd(currentItem);
              }}
              className="flex-1 md:flex-none px-6 py-3 rounded-full bg-[#f3efe6] text-[#0a0a0c] font-bold text-xs uppercase tracking-widest hover:bg-[#c8a97e] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag (${currentItem.price})</span>
            </button>

            <button
              onClick={() => {
                playClick();
                if (onExplore) onExplore();
              }}
              className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-[#f3efe6] font-semibold text-xs uppercase tracking-widest border border-white/15 hover:border-[#c8a97e]/45 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
