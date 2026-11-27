import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Send, ShieldCheck, Globe, ArrowUp, Sparkles, CheckCircle2, Lock } from 'lucide-react';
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
    addToast('Welcome to SUKIA Anime Atelier. Use code "ANIME15" for 15% off.', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05050d] text-slate-400 text-xs border-t border-[#ff2e93]/25 pt-20 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800/80">
          {/* Left Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-3xl sm:text-4xl font-black tracking-[0.22em] text-white uppercase drop-shadow-[0_0_18px_rgba(255,46,147,0.4)] select-none">
                SUKIA
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#ff2e93] text-white text-[9px] font-black uppercase tracking-wider shadow-[2px_2px_0px_#00e5ff]">
                ANIME
              </span>
              <span className="text-[10px] font-mono text-[#00e5ff]">月夜</span>
            </div>
            <p className="text-slate-400 font-light leading-relaxed max-w-sm">
              Neo-Tokyo anime streetwear t-shirts engineered with 280 to 360 GSM combed cotton, shonen boxy silhouettes, and cel-shaded graphics. Crafted in limited collector arcs.
            </p>

            <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500 pt-2 flex-wrap">
              <span>WEIGHT: 280–360 GSM</span>
              <span>•</span>
              <span>100% COMBED COTTON</span>
              <span>•</span>
              <span>NEO-TOKYO SPEC</span>
            </div>
          </div>

          {/* Right Newsletter Signup */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0d1d] manga-panel space-y-4">
              <div className="flex items-center gap-2 text-[#00e5ff] text-xs font-mono tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#ff2e93]" />
                <span>JOIN THE ANIME FREQUENCY // アニメ通信</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white font-display">
                Get OVA Drop Alerts &amp; 15% Off Your First Order
              </h3>
              <p className="text-xs text-slate-400 font-light max-w-md">
                Direct transmission for private anime t-shirt drop previews, archival restocks, and Neo-Tokyo collector invitations.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-[#00e5ff]/10 border border-[#00e5ff]/40 rounded-xl text-[#00e5ff] text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! Use code <strong>ANIME15</strong> at checkout for 15% off.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input
                    type="email"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-[#070711] border border-slate-700 px-4 py-3 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-[#00e5ff] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#ff2e93] text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#ff47a3] transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-[3px_3px_0px_#00e5ff]"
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-b border-slate-800/80">
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              T-SHIRT SILHOUETTES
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
                  Shonen Boxy Fits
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
                  Anime &amp; Mecha Drops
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
                  90s OVA Acid Wash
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
                  360 GSM Armor Blanks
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
                  Collector 1-of-150 Pcs
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              FABRIC & FIT
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('craftsmanship')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Anime Lore &amp; Craft (280–360)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenSizeGuide && onOpenSizeGuide()}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Size & Fit Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('drop-countdown')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Act 02 Drop Timer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate && onNavigate('community')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  #SukiaAnime Lookbook
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2.5 font-light">
              <li><span className="hover:text-white transition-colors cursor-pointer">Free Shipping Over $75</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">30-Day Easy Returns</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Collar Shape Guarantee</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Wash & Care Instructions</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Track Your Order</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              REGION & CURRENCY
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-400" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-slate-300 rounded-lg px-2.5 py-1.5 outline-none cursor-pointer"
                >
                  <option value="USD ($)">United States (USD $)</option>
                  <option value="EUR (€)">European Union (EUR €)</option>
                  <option value="GBP (£)">United Kingdom (GBP £)</option>
                  <option value="JPY (¥)">Japan (JPY ¥)</option>
                  <option value="CAD ($)">Canada (CAD $)</option>
                </select>
              </div>
              <p className="text-[11px] text-slate-500 font-light">
                Complimentary worldwide shipping on all orders over $75.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} SUKIA ANIME ATELIER 月夜. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-end">
            <span className="hover:text-slate-300 cursor-pointer">PRIVACY</span>
            <span className="hover:text-slate-300 cursor-pointer">TERMS</span>
            <span className="hover:text-slate-300 cursor-pointer">LIFETIME COLLAR GUARANTEE</span>
            <Link
              to="/admin"
              className="hover:text-[#00e5ff] transition-colors flex items-center gap-1 text-slate-400"
            >
              <Lock className="w-3 h-3" />
              <span>ADMIN PORTAL</span>
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer ml-2"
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
