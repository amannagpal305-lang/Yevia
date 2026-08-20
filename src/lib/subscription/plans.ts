export type SubscriptionTier = 'FREE' | 'PLUS' | 'PRO';
export type BillingCycle = 'monthly' | 'yearly';

export interface PlanFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  isPopular?: boolean;
  features: string[];
  ctaLabel: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'FREE',
    name: 'YEVIA Free',
    tagline: 'Essential local search and standard recommendations.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Basic search across 12 categories',
      'Standard recommendations',
      'Limited comparisons (up to 2 items)',
      'Saved items (up to 10)',
      'Basic location-based discovery',
      'Standard booking request tracking',
    ],
    ctaLabel: 'Current Plan',
  },
  {
    id: 'PLUS',
    name: 'YEVIA Plus',
    tagline: 'Intelligent decision assistance, price insights & unlimited choices.',
    monthlyPrice: 199,
    yearlyPrice: 1990,
    badge: 'MOST POPULAR',
    isPopular: true,
    features: [
      'Unlimited searches & instant query refinement',
      'Advanced AI recommendations & reasoning',
      'Unlimited comparisons (up to 4 side-by-side)',
      'Smart alternatives on busy providers',
      'Priority recommendations with verified badges',
      'Enhanced filters (radius, ETA, rating)',
      'Live price insights & historic benchmarking',
      'Personalized user preference ranking',
    ],
    ctaLabel: 'Get Plus',
  },
  {
    id: 'PRO',
    name: 'YEVIA Pro',
    tagline: 'Exclusive VIP fleet dispatch, dedicated concierge & max intelligence.',
    monthlyPrice: 499,
    yearlyPrice: 4990,
    badge: 'FLAGSHIP VIP',
    features: [
      'Everything in Plus',
      'Advanced AI decision assistance & custom briefs',
      'Priority search & fastest provider dispatch',
      'Advanced multi-store price intelligence',
      'VIP Emergency SOS priority dispatch',
      'Early access to new ecosystem categories',
      '24/7 dedicated concierge & phone support',
      'Pro-only warranty & zero cancellation fees',
    ],
    ctaLabel: 'Get Pro',
  },
];

export interface ComparisonCategory {
  category: string;
  rows: {
    feature: string;
    free: boolean | string;
    plus: boolean | string;
    pro: boolean | string;
  }[];
}

export const COMPARISON_TABLE: ComparisonCategory[] = [
  {
    category: 'Discovery & Search',
    rows: [
      { feature: 'Search Queries', free: '50 / day', plus: 'Unlimited', pro: 'Unlimited (Priority)' },
      { feature: '12 Smart Categories', free: true, plus: true, pro: true },
      { feature: 'Location Discovery Radius', free: '5 km', plus: '25 km', pro: 'Entire Metro' },
      { feature: 'Multi-Criteria Filter Drawer', free: 'Basic', plus: 'Advanced', pro: 'Advanced' },
    ],
  },
  {
    category: 'Intelligence & Decision-Making',
    rows: [
      { feature: 'Recommendation Scoring', free: 'Rule-based', plus: 'AI Enhanced', pro: 'Full Neural Brief' },
      { feature: 'Reasoning Rationale (Why this option)', free: 'Limited', plus: true, pro: true },
      { feature: 'Personalized Preferences Integration', free: false, plus: true, pro: true },
      { feature: 'Smart Alternatives Fallback Engine', free: false, plus: true, pro: true },
    ],
  },
  {
    category: 'Comparison & Pricing',
    rows: [
      { feature: 'Side-by-Side Comparison Tray', free: '2 items max', plus: '4 items max', pro: '4 items + Deep Matrix' },
      { feature: 'Transparent Price Breakdown (GST + Fees)', free: true, plus: true, pro: true },
      { feature: 'Multi-Store Price Intelligence Benchmark', free: false, plus: 'Standard', pro: 'Real-time Live Radar' },
    ],
  },
  {
    category: 'Account, Perks & Support',
    rows: [
      { feature: 'Saved / Favorites Library', free: '10 items', plus: 'Unlimited', pro: 'Unlimited' },
      { feature: 'Search History Tracking', free: '5 entries', plus: 'Full History', pro: 'Full History + Export' },
      { feature: 'Reward Coins Multiplier', free: '1x', plus: '2x Coins', pro: '4x VIP Coins' },
      { feature: 'Support Level', free: 'Community', plus: 'Priority Email', pro: '24/7 Phone Concierge' },
    ],
  },
];
