import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useSoundFX } from '../../hooks/useSoundFX';

const CATEGORY_CARDS = [
  {
    id: 'oversized',
    title: 'Boxy & Drop-Shoulder',
    subtitle: '300–330 GSM architectural drapes with widened chests',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=85',
    tag: '01 / SILHOUETTE'
  },
  {
    id: 'graphic',
    title: 'Atelier Graphic Tees',
    subtitle: 'High-density screenprints & tactile puff typography',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85',
    tag: '02 / GRAPHIC'
  },
  {
    id: 'vintage',
    title: 'Mineral & Stone Wash',
    subtitle: 'One-of-one garment-dyed patinas & sun-faded blacks',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=85',
    tag: '03 / WASHED'
  },
  {
    id: 'minimal',
    title: '360 GSM Core Blanks',
    subtitle: 'Double-knit opaque essentials milled in Milan & Kyoto',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=85',
    tag: '04 / ESSENTIALS'
  }
];

export default function CategoryGrid({ onSelectCategory }) {
  const { playClick, playHover } = useSoundFX();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#c8a97e] block mb-2">
            02 // CURATED SILHOUETTES
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f3efe6] font-display">
            Shop by{' '}
            <span className="font-editorial italic font-semibold normal-case text-4xl sm:text-5xl text-[#c8a97e]">
              Cut &amp; Finish
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-stone-400 max-w-md font-light">
          Four foundational silhouettes crafted from ring-spun combed cotton between 280 and 360 GSM.
        </p>
      </div>

      {/* 4-Card Visual Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_CARDS.map((cat) => (
          <div
            key={cat.id}
            onClick={() => {
              playClick();
              if (onSelectCategory) onSelectCategory(cat.id);
            }}
            onMouseEnter={playHover}
            className="group relative h-96 rounded-3xl overflow-hidden bg-[#111115] border border-white/10 hover:border-[#c8a97e]/50 transition-all duration-500 cursor-pointer shadow-xl"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover object-center filter grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/35 to-transparent transition-opacity duration-300" />

            <div className="absolute top-4 left-4 z-10">
              <span className="px-2.5 py-1 rounded-full bg-[#0a0a0c]/80 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-stone-300 border border-white/10">
                {cat.tag}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end z-10">
              <h3 className="text-lg font-bold text-[#f3efe6] uppercase tracking-tight leading-tight group-hover:text-[#c8a97e] transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs text-stone-300/85 font-light mt-1 line-clamp-2">
                {cat.subtitle}
              </p>

              <div className="mt-4 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#f3efe6] group-hover:translate-x-1 transition-transform">
                <span>Explore Cut</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#c8a97e]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
