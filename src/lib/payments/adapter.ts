export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: number;
  currency: string;
  provider: string;
  error?: string;
}

export class PaymentGatewayAdapter {
  private static provider = process.env.PAYMENT_PROVIDER || 'mock';

  /**
   * Process payment for booking or wallet topup
   */
  static async processPayment(
    amount: number,
    currency = 'USD',
    userId: string,
    method: 'WALLET' | 'CARD' | 'COINS'
  ): Promise<PaymentResult> {
    const paymentSecret = process.env.PAYMENT_SECRET;
    
    if (!paymentSecret && this.provider !== 'mock') {
      throw new Error('PAYMENT_SECRET is required on server for live payment gateway.');
    }

    // Mock Adapter Implementation
    const isMock = this.provider === 'mock' || !paymentSecret;
    const transactionId = `tx_yevia_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    return {
      success: true,
      transactionId,
      amount,
      currency,
      provider: isMock ? 'YEVIA_MOCK_PAYMENT_GATEWAY' : this.provider,
    };
  }
}
