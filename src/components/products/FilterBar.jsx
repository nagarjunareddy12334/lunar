import React from 'react';
import { CATEGORIES, GSM_WEIGHTS, SIZES } from '../../data/products';
import { ArrowUpDown } from 'lucide-react';

export default function FilterBar({
  selectedCategory,
  onSelectCategory,
  selectedGsm,
  onSelectGsm,
  selectedSize,
  onSelectSize,
  sortBy,
  onSelectSort,
  onlyInStock,
  onToggleInStock,
  totalResults,
}) {
  return (
    <div className="space-y-4 mb-8">
      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-[#f3efe6] text-[#0a0a0c] font-bold shadow-lg'
                  : 'bg-[#111115] text-stone-300 hover:text-white hover:bg-[#18181d] border border-white/10 hover:border-[#c8a97e]/40'
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected ? 'bg-[#0a0a0c] text-[#c8a97e]' : 'bg-white/5 text-stone-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary Filter & Sort Controls Bar */}
      <div className="p-3 sm:p-4 rounded-2xl bg-[#111115] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono overflow-hidden">
        {/* Left: Size Selector Pills & GSM filter */}
        <div className="flex flex-wrap items-center gap-3">
          {/* GSM Weight Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-stone-400 uppercase hidden sm:inline">Weight:</span>
            <select
              value={selectedGsm}
              onChange={(e) => onSelectGsm(e.target.value)}
              className="bg-[#0a0a0c] text-stone-200 border border-white/15 rounded-xl px-3 py-1.5 text-xs font-mono uppercase outline-none focus:border-[#c8a97e] transition-colors cursor-pointer"
            >
              {GSM_WEIGHTS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Size Filter */}
          <div className="flex items-center gap-1">
            <span className="text-stone-400 uppercase hidden md:inline mr-1">Size:</span>
            <button
              onClick={() => onSelectSize('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono uppercase transition-colors cursor-pointer ${
                selectedSize === 'all'
                  ? 'bg-[#f3efe6] text-[#0a0a0c] font-bold'
                  : 'bg-[#0a0a0c] text-stone-400 hover:text-white border border-white/10'
              }`}
            >
              All
            </button>
            {SIZES.map((sz) => (
              <button
                key={sz}
                onClick={() => onSelectSize(sz)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono uppercase transition-colors cursor-pointer ${
                  selectedSize === sz
                    ? 'bg-[#f3efe6] text-[#0a0a0c] font-bold'
                    : 'bg-[#0a0a0c] text-stone-400 hover:text-white border border-white/10'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Right: In Stock Toggle & Sort Dropdown & Counter */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer select-none text-stone-300 hover:text-white">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => onToggleInStock(e.target.checked)}
              className="rounded bg-[#0a0a0c] border-white/20 text-[#c8a97e] focus:ring-0 cursor-pointer"
            />
            <span className="text-[11px]">In Stock Only</span>
          </label>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 hidden sm:inline" />
            <select
              value={sortBy}
              onChange={(e) => onSelectSort(e.target.value)}
              className="bg-[#0a0a0c] text-stone-200 border border-white/15 rounded-xl px-3 py-1.5 text-xs font-mono uppercase outline-none focus:border-[#c8a97e] transition-colors cursor-pointer"
            >
              <option value="featured">Featured Pieces</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="gsm-desc">Weight: Heaviest First</option>
            </select>
          </div>

          <span className="text-stone-400 font-mono text-[11px] pl-2 border-l border-white/10">
            {totalResults} {totalResults === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>
      </div>
    </div>
  );
}
