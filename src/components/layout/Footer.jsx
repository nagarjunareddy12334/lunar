import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Globe, ArrowUp, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function Footer({ onNavigate, onSelectCategory, onOpenSizeGuide }) {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currency, setCurrency] = useState('USD ($)');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    setSubscribed(true);
    addToast('Welcome to SUKIA Atelier. Use code "SUKIA15" for 15% off.', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060608] text-stone-400 text-xs border-t border-white/10 pt-20 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Left Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-[0.26em] text-[#f3efe6] uppercase select-none">
                SUKIA
              </span>
              <span className="text-[10px] font-mono tracking-[0.35em] text-[#c8a97e] mt-1">
                ATELIER // HEAVYWEIGHT APPAREL
              </span>
            </div>
            <p className="text-stone-400 font-light leading-relaxed max-w-sm">
              Sculptural contemporary streetwear engineered with 280 to 360 GSM combed cotton, drop-shoulder silhouettes, and zero-sag collars. Produced in numbered small batches.
            </p>

            <div className="flex items-center gap-4 text-[11px] font-mono text-stone-500 pt-2 flex-wrap">
              <span>WEIGHT: 280–360 GSM</span>
              <span>•</span>
              <span>100% COMBED COTTON</span>
              <span>•</span>
              <span>PRE-SHRUNK</span>
            </div>
          </div>

          {/* Right Newsletter Signup */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#111115] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-[#c8a97e] text-xs font-mono tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>JOIN THE ATELIER LIST</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#f3efe6] font-display">
                Early Capsule Access &amp; 15% Off Your First Order
              </h3>
              <p className="text-xs text-stone-400 font-light max-w-md">
                Receive private previews for upcoming garment releases, seasonal restocks, and archival editions.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-[#c8a97e]/10 border border-[#c8a97e]/35 rounded-xl text-[#f3efe6] text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#c8a97e]" />
                  <span>Subscribed! Use code <strong>SUKIA15</strong> at checkout for 15% off.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input
                    type="email"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-[#0a0a0c] border border-white/15 px-4 py-3 rounded-xl text-xs text-[#f3efe6] placeholder-stone-500 outline-none focus:border-[#c8a97e] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#f3efe6] text-[#0a0a0c] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#c8a97e] transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-b border-white/10">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#f3efe6] mb-4">
              SILHOUETTES
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <button
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory('oversized');
                    if (onNavigate) onNavigate('catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Oversized &amp; Boxy Fits
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory('graphic');
                    if (onNavigate) onNavigate('catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Atelier Graphic Tees
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory('vintage');
                    if (onNavigate) onNavigate('catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Mineral &amp; Stone Wash
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory('minimal');
                    if (onNavigate) onNavigate('catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  360 GSM Core Blanks
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory('limited');
                    if (onNavigate) onNavigate('catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Numbered 1-of-150 Pieces
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#f3efe6] mb-4">
              TEXTILE &amp; FIT
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('fabric-guide')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  GSM Weight Guide (280–360)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenSizeGuide && onOpenSizeGuide()}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Size &amp; Fit Measurements
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('bundle-builder')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  2-Tee Rotation Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('community')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Community Lookbook
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#f3efe6] mb-4">
              CLIENT CARE
            </h4>
            <ul className="space-y-2.5 font-light">
              <li><span className="hover:text-white transition-colors cursor-pointer">Free Shipping Over $75</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">30-Day Easy Returns</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Collar Shape Guarantee</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Wash &amp; Care Guide</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Track Your Order</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#f3efe6] mb-4">
              REGION &amp; CURRENCY
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-stone-400" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-[#111115] border border-white/10 text-stone-300 rounded-lg px-2.5 py-1.5 outline-none cursor-pointer"
                >
                  <option value="USD ($)">United States (USD $)</option>
                  <option value="EUR (€)">European Union (EUR €)</option>
                  <option value="GBP (£)">United Kingdom (GBP £)</option>
                  <option value="JPY (¥)">Japan (JPY ¥)</option>
                  <option value="CAD ($)">Canada (CAD $)</option>
                </select>
              </div>
              <p className="text-[11px] text-stone-500 font-light">
                Complimentary worldwide shipping on all orders over $75.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <div>
            © {new Date().getFullYear()} SUKIA ATELIER. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-end">
            <span className="hover:text-stone-300 cursor-pointer">PRIVACY</span>
            <span className="hover:text-stone-300 cursor-pointer">TERMS</span>
            <span className="hover:text-stone-300 cursor-pointer">COLLAR GUARANTEE</span>
            <Link
              to="/admin"
              className="hover:text-[#c8a97e] transition-colors flex items-center gap-1 text-stone-400"
            >
              <Lock className="w-3 h-3" />
              <span>ADMIN PORTAL</span>
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#111115] border border-white/10 text-stone-400 hover:text-white transition-colors cursor-pointer ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
