import React, { useState } from 'react';
import { Heart, Eye, Plus, Star, Check, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useSoundFX } from '../../hooks/useSoundFX';

export default function ProductCard({ product, onQuickView, onSelectProduct }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { playClick, playHover, playSuccessChime } = useSoundFX();

  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0] : null
  );
  const [showQuickAddSizes, setShowQuickAddSizes] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = selectedColor?.image || product.images[0];
  const secondaryImage = product.images[1] || activeImage;
  const isSaved = isInWishlist(product.id);

  const handleCardClick = () => {
    playClick();
    if (onSelectProduct) {
      onSelectProduct(product);
    } else if (onQuickView) {
      onQuickView(product);
    }
  };

  const handleQuickAdd = (size, e) => {
    if (e) e.stopPropagation();
    addToCart(product, size, selectedColor?.name, 1);
    playSuccessChime();
    setJustAdded(true);
    setShowQuickAddSizes(false);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    if (!isSaved) {
      playSuccessChime();
    } else {
      playClick(900);
    }
  };

  return (
    <div
      className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-[#111115] border border-white/10 hover:border-[#c8a97e]/55 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 cursor-pointer"
      onMouseEnter={() => playHover()}
      onMouseLeave={() => setShowQuickAddSizes(false)}
      onClick={handleCardClick}
    >
      {/* 2-Image Showcase Container with Smooth Crossfade */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0c]">
        <img
          src={activeImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {secondaryImage && secondaryImage !== activeImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out group-hover:scale-105 pointer-events-none"
            loading="lazy"
          />
        )}

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full bg-[#0a0a0c]/85 backdrop-blur-md text-[#f3efe6] text-[10px] font-mono uppercase tracking-wider font-semibold border border-white/15 shadow-lg">
              {product.badge}
            </span>
          )}
          {product.gsm && (
            <span className="px-2 py-0.5 rounded-md bg-[#c8a97e]/15 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-[#c8a97e] border border-[#c8a97e]/35 w-fit">
              {product.gsm} GSM
            </span>
          )}
          {product.stock <= 5 && (
            <span className="px-2 py-0.5 rounded-md bg-rose-950/90 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-rose-300 border border-rose-500/30 w-fit">
              Only {product.stock} left
            </span>
          )}
        </div>

        {/* Back View Indicator Pill */}
        {secondaryImage && secondaryImage !== activeImage && (
          <div className="absolute bottom-16 right-3 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-stone-300 border border-white/10">
              Back View
            </span>
          </div>
        )}

        {/* Wishlist Toggle Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 z-20 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 cursor-pointer ${
            isSaved
              ? 'bg-[#c8a97e] text-black shadow-lg scale-105'
              : 'bg-[#0a0a0c]/75 text-stone-300 hover:text-white hover:bg-[#0a0a0c]/95 border border-white/15 hover:scale-105'
          }`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 transition-transform ${isSaved ? 'fill-black' : ''}`} />
        </button>

        {/* Bottom Quick Action Overlay Bar */}
        <div className="absolute inset-x-3 bottom-3 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playClick();
              if (onQuickView) onQuickView(product);
            }}
            className="flex-1 py-2.5 bg-black/85 hover:bg-black text-[#f3efe6] text-xs font-mono uppercase tracking-wider rounded-xl backdrop-blur-md border border-white/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg hover:border-[#c8a97e]/50"
            title="Quick View"
          >
            <Eye className="w-3.5 h-3.5 text-[#c8a97e]" />
            <span>Quick View</span>
          </button>

          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                playClick();
                if (product.sizes && product.sizes.length > 1) {
                  setShowQuickAddSizes(!showQuickAddSizes);
                } else {
                  handleQuickAdd('ONE SIZE', e);
                }
              }}
              className={`p-2.5 rounded-xl transition-all shadow-lg flex items-center justify-center cursor-pointer ${
                justAdded
                  ? 'bg-[#c8a97e] text-black'
                  : 'bg-[#f3efe6] text-[#0a0a0c] hover:bg-[#c8a97e]'
              }`}
              title="Quick Add Size"
              aria-label="Quick Add Size"
            >
              {justAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>

            {showQuickAddSizes && (
              <div
                className="absolute bottom-full right-0 mb-2 p-2 bg-[#16161b] border border-white/15 rounded-xl shadow-2xl z-30 flex gap-1 animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={(e) => handleQuickAdd(s, e)}
                    className="px-2.5 py-1 text-[11px] font-mono text-stone-200 hover:text-black hover:bg-[#c8a97e] rounded-lg transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Details Content */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 uppercase tracking-wider mb-1.5">
            <span className="text-[#c8a97e] font-medium">{product.fit || 'Oversized'}</span>
            <div className="flex items-center gap-1 text-stone-300">
              <Star className="w-3 h-3 text-[#c8a97e] fill-[#c8a97e]" />
              <span>{product.rating}</span>
              <span className="text-stone-500">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="text-sm sm:text-base font-bold text-[#f3efe6] uppercase tracking-tight group-hover:text-white transition-colors line-clamp-1 flex items-center justify-between gap-2">
            <span>{product.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#c8a97e] shrink-0" />
          </h3>

          <p className="text-xs text-stone-400 line-clamp-1 mt-1 font-light">
            {product.tagline}
          </p>
        </div>

        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {product.colors &&
              product.colors.map((color) => {
                const isSelected = selectedColor?.name === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      playClick(1500);
                      setSelectedColor(color);
                    }}
                    className={`w-4 h-4 rounded-full border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#c8a97e] scale-125 ring-1 ring-[#c8a97e]/50'
                        : 'border-white/20 hover:scale-110 opacity-75'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={color.name}
                  />
                );
              })}
          </div>

          <div className="flex items-baseline gap-2 text-right font-mono">
            {product.originalPrice && (
              <span className="text-xs text-stone-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-bold text-[#f3efe6]">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
