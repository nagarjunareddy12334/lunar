import React, { useState, useEffect } from 'react';
import { Clock, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useToast } from '../../context/ToastContext';

export default function DropCountdown() {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 28,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    setIsSubscribed(true);

    confetti({
      particleCount: 80,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#c8a97e', '#f3efe6', '#ffffff'],
    });

    addToast('Private Archive Access Confirmed. Use code "SUKIA15" for 15% off.', 'success');
  };

  return (
    <section id="drop-countdown" className="py-20 bg-[#0a0a0c] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-12 lg:p-14 rounded-3xl atelier-card-accent relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c8a97e]/10 border border-[#c8a97e]/35 text-[#c8a97e] text-[11px] font-mono tracking-widest uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e] animate-ping"></span>
                <span>07 // UPCOMING CAPSULE RELEASE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#f3efe6] font-display mb-3">
                CAPSULE 05:{' '}
                <span className="font-editorial italic font-semibold normal-case text-4xl sm:text-5xl shimmer-atelier">
                  Mineral &amp; Earth
                </span>
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl mb-6 font-light">
                Strictly limited to 150 numbered 340 GSM garments finished with botanical pigment dyes and tonal embroidered atelier labels. Reserve priority access 15 minutes before public release.
              </p>

              {/* VIP Subscription Form */}
              {isSubscribed ? (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#c8a97e]/10 border border-[#c8a97e]/35 text-[#f3efe6] animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#c8a97e]" />
                  <div className="text-xs sm:text-sm font-medium">
                    Priority access confirmed. Your private code is{' '}
                    <span className="font-mono font-bold text-black bg-[#c8a97e] px-2 py-0.5 rounded">
                      SUKIA15
                    </span>
                    .
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <input
                    type="email"
                    placeholder="Enter email for private preview..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-[#0a0a0c] border border-white/15 focus:border-[#c8a97e] text-[#f3efe6] placeholder-stone-500 px-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-[#f3efe6] text-[#0a0a0c] hover:bg-[#c8a97e] font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-lg"
                  >
                    <span>Notify Me</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Countdown Boxes */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full">
                <div className="bg-[#0a0a0c] border border-white/10 p-4 sm:p-5 rounded-2xl text-center">
                  <span className="block text-2xl sm:text-4xl font-bold font-display text-[#f3efe6]">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] sm:text-xs font-mono text-stone-500 uppercase tracking-wider mt-1">
                    DAYS
                  </span>
                </div>
                <div className="bg-[#0a0a0c] border border-white/10 p-4 sm:p-5 rounded-2xl text-center">
                  <span className="block text-2xl sm:text-4xl font-bold font-display text-[#f3efe6]">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] sm:text-xs font-mono text-stone-500 uppercase tracking-wider mt-1">
                    HOURS
                  </span>
                </div>
                <div className="bg-[#0a0a0c] border border-white/10 p-4 sm:p-5 rounded-2xl text-center">
                  <span className="block text-2xl sm:text-4xl font-bold font-display text-[#f3efe6]">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] sm:text-xs font-mono text-stone-500 uppercase tracking-wider mt-1">
                    MINS
                  </span>
                </div>
                <div className="bg-[#0a0a0c] border border-[#c8a97e]/45 p-4 sm:p-5 rounded-2xl text-center">
                  <span className="block text-2xl sm:text-4xl font-bold font-display text-[#c8a97e]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] sm:text-xs font-mono text-stone-500 uppercase tracking-wider mt-1">
                    SECS
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-stone-400 text-xs font-mono">
                <Clock className="w-3.5 h-3.5 text-[#c8a97e]" />
                <span>GLOBAL RELEASE: 18:00 CET</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
