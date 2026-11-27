export const VALID_PROMO_CODES = {
  ONEPIECE15: { discountPercent: 15, label: '15% Off Sukia Grand Line Drop' },
  LUFFY15: { discountPercent: 15, label: '15% Off Straw Hat Bounty Drop' },
  GEAR5: { discountPercent: 20, label: '20% Off Gear 5 Collector Drop' },
  ANIME15: { discountPercent: 15, label: '15% Off Sukia Anime Drop' },
  OTAKU20: { discountPercent: 20, label: '20% Off Neo-Tokyo Otaku Club' },
  SHONEN15: { discountPercent: 15, label: '15% Off Shonen Heavyweight Drop' },
  SUKIA15: { discountPercent: 15, label: '15% Off Sukia Grand Line Drop' },
  SUKIAFUNK: { discountPercent: 20, label: '20% Off Sukia Collector Club' },
  LUNAR15: { discountPercent: 15, label: '15% Off Sukia Welcome' },
  ECLIPSE20: { discountPercent: 20, label: '20% Off VIP Eclipse Drop' },
  VIP10: { discountPercent: 10, label: '10% Off Member Access' },
};

export const FREE_SHIPPING_THRESHOLD = 250;

export function formatPrice(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
