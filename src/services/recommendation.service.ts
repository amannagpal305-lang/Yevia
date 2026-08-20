import { CatalogItem } from '@/lib/catalog/types';
import { ParsedSearchIntent, RecommendationScore, UserPreferences } from '@/lib/models';

export class RecommendationService {
  /**
   * Calculates transparent, rule-based recommendation score and generates checklist reasons
   */
  static evaluateItem(
    item: CatalogItem,
    intent: ParsedSearchIntent,
    userPrefs?: Partial<UserPreferences>
  ): RecommendationScore {
    let relevanceScore = 20;
    let budgetScore = 20;
    let proximityScore = 20;
    let ratingScore = 20;
    let availabilityScore = 15;
    let preferenceBonus = 5;

    const checklistReasons: string[] = [];

    // 1. Relevance evaluation
    if (intent.category && item.category === intent.category) {
      relevanceScore = 25;
    }

    // 2. Budget evaluation
    if (intent.maxBudget) {
      if (item.price <= intent.maxBudget) {
        budgetScore = 25;
        const diff = intent.maxBudget - item.price;
        if (diff > 0) {
          checklistReasons.push(`Fits your target budget (₹${diff.toLocaleString('en-IN')} below ₹${intent.maxBudget.toLocaleString('en-IN')})`);
        } else {
          checklistReasons.push(`Matches your exact ₹${intent.maxBudget.toLocaleString('en-IN')} budget`);
        }
      } else {
        budgetScore = 5;
      }
    } else if (item.isBestValue || intent.pricePreference === 'cheap') {
      budgetScore = 22;
      checklistReasons.push(`Ranked as best value in local service benchmark`);
    }

    // 3. Proximity evaluation
    if (item.distanceKm <= 2.0) {
      proximityScore = 25;
      checklistReasons.push(`Close to your location (${item.distanceKm} km away)`);
    } else if (item.distanceKm <= 5.0) {
      proximityScore = 18;
      checklistReasons.push(`Within standard delivery radius (${item.distanceKm} km)`);
    } else {
      proximityScore = 10;
    }

    // 4. Rating evaluation
    if (item.rating >= 4.8) {
      ratingScore = 25;
      checklistReasons.push(`Highly rated (${item.rating}★ across ${item.reviewCount}+ verified reviews)`);
    } else if (item.rating >= 4.5) {
      ratingScore = 18;
      checklistReasons.push(`Positive customer rating (${item.rating}★)`);
    } else {
      ratingScore = 12;
    }

    // 5. Availability & Timing evaluation
    if (intent.datePreference === 'tomorrow') {
      availabilityScore = 20;
      checklistReasons.push(`Available for arrival tomorrow`);
    } else if (intent.datePreference === 'today' || intent.urgency === 'immediate') {
      if (item.availability.includes('Now') || item.availability.includes('30 mins') || item.availability.includes('Today')) {
        availabilityScore = 25;
        checklistReasons.push(`Instant / same-day dispatch ready (${item.estimatedTime})`);
      } else {
        availabilityScore = 8;
      }
    } else {
      availabilityScore = 15;
      checklistReasons.push(`Verified booking availability (${item.availability})`);
    }

    // 6. User Preferences Bonus
    if (userPrefs?.preferredCategories && userPrefs.preferredCategories.includes(item.category)) {
      preferenceBonus += 5;
    }

    const totalScore = Math.min(100, relevanceScore + budgetScore + proximityScore + ratingScore + availabilityScore + preferenceBonus);

    return {
      totalScore,
      criteriaScores: {
        relevance: relevanceScore,
        budgetMatch: budgetScore,
        proximity: proximityScore,
        ratingQuality: ratingScore,
        availability: availabilityScore,
        userPreferenceBonus: preferenceBonus,
      },
      checklistReasons,
    };
  }
}
