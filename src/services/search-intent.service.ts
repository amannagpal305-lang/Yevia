import { ParsedSearchIntent } from '@/lib/models';
import { CategorySlug } from '@/lib/catalog/types';

export class SearchIntentService {
  /**
   * Parses natural-language request into structured editable intent
   */
  static parseQuery(rawQuery: string, defaultLocation = 'Current Location'): ParsedSearchIntent {
    const trimmed = (rawQuery || '').trim();
    const lower = trimmed.toLowerCase();

    let category: CategorySlug | undefined;
    let categoryLabel: string | undefined;
    let service: string | undefined;
    let pricePreference: 'cheap' | 'balanced' | 'premium' | 'any' = 'any';
    let datePreference: 'today' | 'tomorrow' | 'this_week' | 'flexible' = 'flexible';
    let urgency: 'immediate' | 'today' | 'flexible' = 'flexible';
    let maxBudget: number | undefined;

    // 1. Detect Category & Service Sub-intent
    if (lower.includes('electrician') || lower.includes('electrical') || lower.includes('wiring') || lower.includes('short circuit') || lower.includes('switch')) {
      category = 'electrical';
      categoryLabel = 'Electrical';
      service = 'Master Electrician';
    } else if (lower.includes('plumber') || lower.includes('plumbing') || lower.includes('leak') || lower.includes('pipe') || lower.includes('tap')) {
      category = 'plumbing';
      categoryLabel = 'Plumbing';
      service = 'Emergency Plumbing';
    } else if (lower.includes('laptop') || lower.includes('computer') || lower.includes('coding') || lower.includes('macbook')) {
      category = 'electronics';
      categoryLabel = 'Electronics';
      service = 'Developer Laptop';
    } else if (lower.includes('headphone') || lower.includes('audio') || lower.includes('earphones') || lower.includes('anc')) {
      category = 'electronics';
      categoryLabel = 'Electronics';
      service = 'ANC Headphones';
    } else if (lower.includes('cab') || lower.includes('airport') || lower.includes('taxi') || lower.includes('travel') || lower.includes('ride')) {
      category = 'travel';
      categoryLabel = 'Travel';
      service = 'Airport Express Cab';
    } else if (lower.includes('food') || lower.includes('meal') || lower.includes('dinner') || lower.includes('lunch') || lower.includes('4 people') || lower.includes('restaurant')) {
      category = 'food';
      categoryLabel = 'Food';
      service = 'Group Meal for 4';
    } else if (lower.includes('clean') || lower.includes('deep clean') || lower.includes('house clean')) {
      category = 'cleaning';
      categoryLabel = 'Cleaning';
      service = 'Deep Home Sanitization';
    } else if (lower.includes('ac') || lower.includes('cooling') || lower.includes('air conditioner')) {
      category = 'home-services';
      categoryLabel = 'Home Services';
      service = 'AC Jet Pump Servicing';
    } else if (lower.includes('laundry') || lower.includes('dry clean') || lower.includes('wash')) {
      category = 'local-services';
      categoryLabel = 'Local Services';
      service = 'Doorstep Express Laundry';
    } else if (lower.includes('python') || lower.includes('coding tutor') || lower.includes('mentor') || lower.includes('tutor')) {
      category = 'education';
      categoryLabel = 'Education';
      service = '1-on-1 Coding Mentor';
    } else if (lower.includes('backpack') || lower.includes('bag') || lower.includes('shopping')) {
      category = 'shopping';
      categoryLabel = 'Shopping';
      service = 'Tech Commuter Backpack';
    }

    // 2. Detect Price Preference
    if (lower.includes('cheap') || lower.includes('cheapest') || lower.includes('budget') || lower.includes('affordable') || lower.includes('low cost')) {
      pricePreference = 'cheap';
    } else if (lower.includes('premium') || lower.includes('luxury') || lower.includes('high end') || lower.includes('best')) {
      pricePreference = 'premium';
    } else if (lower.includes('value') || lower.includes('balanced')) {
      pricePreference = 'balanced';
    }

    // 3. Detect Budget Amount
    const kMatch = lower.match(/(?:under|below|<|within|upto|budget)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
    if (kMatch) {
      maxBudget = parseFloat(kMatch[1]) * 1000;
    } else {
      const numMatch = lower.match(/(?:under|below|<|within|upto|budget)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)/i);
      if (numMatch) {
        const parsed = parseFloat(numMatch[1].replace(/,/g, ''));
        if (!isNaN(parsed)) maxBudget = parsed;
      }
    }

    // 4. Detect Date / Timing Preference
    if (lower.includes('tomorrow')) {
      datePreference = 'tomorrow';
      urgency = 'today';
    } else if (lower.includes('today') || lower.includes('tonight') || lower.includes('now') || lower.includes('urgent') || lower.includes('emergency')) {
      datePreference = 'today';
      urgency = 'immediate';
    } else if (lower.includes('this week') || lower.includes('weekend')) {
      datePreference = 'this_week';
    }

    return {
      rawQuery: trimmed,
      category,
      categoryLabel: categoryLabel || (category ? category.toUpperCase() : 'All Categories'),
      service: service || (trimmed ? trimmed : 'Any Service or Product'),
      pricePreference,
      maxBudget,
      locationText: lower.includes('near me') || lower.includes('nearby') ? defaultLocation : defaultLocation,
      datePreference,
      urgency,
      isEditedByUser: false,
    };
  }
}
