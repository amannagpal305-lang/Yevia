import { PriceBreakdown } from '@/lib/models';

export class PricingService {
  /**
   * Calculates fully transparent price breakdown
   */
  static calculateBreakdown(basePrice: number, currency: 'INR' | 'USD' = 'INR', priceUnit = 'flat'): PriceBreakdown {
    // 5% platform & safety guarantee fee (capped at 49 INR or $1.50)
    const platformFee = currency === 'INR'
      ? Math.min(49, Math.max(15, Math.round(basePrice * 0.03)))
      : Math.min(1.5, Math.max(0.5, Math.round(basePrice * 0.03 * 100) / 100));

    // 18% GST (India) or 7% State Tax (US)
    const taxRate = currency === 'INR' ? 0.18 : 0.07;
    const taxes = Math.round(basePrice * taxRate * 100) / 100;

    // Coins reward (5 coins per dollar or 1 coin per 10 INR)
    const coinsReward = currency === 'INR' ? Math.floor(basePrice * 0.1) : Math.floor(basePrice * 5);

    const estimatedTotal = Math.round((basePrice + platformFee + taxes) * 100) / 100;

    return {
      basePrice,
      platformFee,
      taxes,
      discount: 0,
      coinsReward,
      estimatedTotal,
      currency,
      priceUnit,
      isTransparent: true,
    };
  }

  static formatPriceString(amount: number, currency: 'INR' | 'USD' = 'INR'): string {
    if (currency === 'USD') {
      return `$${amount.toFixed(2)}`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }
}
