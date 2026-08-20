import { SubscriptionTier, BillingCycle, SUBSCRIPTION_PLANS, SubscriptionPlan } from '@/lib/subscription/plans';

export interface UserSubscriptionState {
  tier: SubscriptionTier;
  billingCycle: BillingCycle;
  status: 'ACTIVE' | 'CANCELLED' | 'EXPIRED';
  startDate: string;
  nextRenewalDate: string;
  paymentMethod: {
    type: 'UPI' | 'CARD' | 'NETBANKING';
    last4?: string;
    vpa?: string;
  };
  amountPaid: number;
}

const DEFAULT_FREE_STATE: UserSubscriptionState = {
  tier: 'FREE',
  billingCycle: 'monthly',
  status: 'ACTIVE',
  startDate: new Date().toISOString(),
  nextRenewalDate: 'Lifetime',
  paymentMethod: {
    type: 'UPI',
    vpa: 'user@yevia',
  },
  amountPaid: 0,
};

export class SubscriptionService {
  private static STORAGE_KEY = 'yevia_user_subscription';

  static getSubscription(): UserSubscriptionState {
    if (typeof window === 'undefined') return DEFAULT_FREE_STATE;
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return DEFAULT_FREE_STATE;
  }

  static saveSubscription(state: UserSubscriptionState) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  static async createPaymentSession(
    tier: SubscriptionTier,
    billingCycle: BillingCycle,
    paymentMethod: UserSubscriptionState['paymentMethod']
  ): Promise<{ success: boolean; subscriptionId: string; amount: number }> {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === tier);
    const amount = billingCycle === 'yearly' ? plan?.yearlyPrice || 0 : plan?.monthlyPrice || 0;

    // Simulate backend payment verification delay
    await new Promise((res) => setTimeout(res, 1200));

    const renewalDays = billingCycle === 'yearly' ? 365 : 30;
    const renewalDate = new Date(Date.now() + renewalDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const newState: UserSubscriptionState = {
      tier,
      billingCycle,
      status: 'ACTIVE',
      startDate: new Date().toISOString(),
      nextRenewalDate: renewalDate,
      paymentMethod,
      amountPaid: amount,
    };

    this.saveSubscription(newState);

    return {
      success: true,
      subscriptionId: `SUB-YEVIA-${Math.floor(100000 + Math.random() * 900000)}`,
      amount,
    };
  }

  static cancelSubscription(): UserSubscriptionState {
    const current = this.getSubscription();
    const updated: UserSubscriptionState = {
      ...current,
      status: 'CANCELLED',
    };
    this.saveSubscription(updated);
    return updated;
  }

  static downgradeToFree(): UserSubscriptionState {
    this.saveSubscription(DEFAULT_FREE_STATE);
    return DEFAULT_FREE_STATE;
  }
}
