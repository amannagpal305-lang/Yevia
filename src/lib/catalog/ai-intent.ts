import { AIQueryParsed, CategorySlug, ItemType } from './types';

interface QueryPattern {
  keywords: string[];
  category: CategorySlug;
  type: ItemType;
  defaultRefinements: string[];
  sampleUseCase: string;
}

const INTENT_PATTERNS: QueryPattern[] = [
  {
    keywords: ['plumber', 'plumbing', 'leak', 'tap', 'pipe', 'drain', 'basin', 'geyser leak'],
    category: 'plumbing',
    type: 'service',
    defaultRefinements: ['Emergency leak repair', 'Bathroom tap fix', 'Pipe unclogging', 'Water motor repair'],
    sampleUseCase: 'Home plumbing and water fixtures',
  },
  {
    keywords: ['electrician', 'electrical', 'wiring', 'switch', 'breaker', 'mcb', 'short circuit', 'fan', 'light'],
    category: 'electrical',
    type: 'service',
    defaultRefinements: ['Short circuit fix', 'Ceiling fan install', 'MCB switch replacement', 'Inverter setup'],
    sampleUseCase: 'Electrical power, wiring and fixtures',
  },
  {
    keywords: ['laptop', 'macbook', 'computer', 'notebook', 'pc', 'coding', 'developer', 'programming'],
    category: 'electronics',
    type: 'product',
    defaultRefinements: ['Coding & Software Dev', 'Lightweight for College', 'Gaming & Rendering', 'Under ₹50,000'],
    sampleUseCase: 'Software development and multitasking',
  },
  {
    keywords: ['headphone', 'headphones', 'earphone', 'earphones', 'earbuds', 'anc', 'audio', 'sound', 'music', 'cheapest'],
    category: 'electronics',
    type: 'product',
    defaultRefinements: ['Active Noise Cancelling', 'Under ₹3,000', 'Long Battery Life', 'Gaming with Mic'],
    sampleUseCase: 'Immersive audio and hands-free calls',
  },
  {
    keywords: ['cab', 'taxi', 'airport', 'ride', 'travel', 'car hire', 'driver', 'chauffeur', 'shuttle'],
    category: 'travel',
    type: 'service',
    defaultRefinements: ['Airport Express', 'Full-Day Rental', 'Prime Sedan', 'Instant Pickup'],
    sampleUseCase: 'Airport and city urban transit',
  },
  {
    keywords: ['food', 'meal', 'dinner', 'lunch', 'eat', '4 people', '4 persons', 'restaurant', 'family meal', 'grocery', 'snack'],
    category: 'food',
    type: 'product',
    defaultRefinements: ['Feast for 4 People', 'Quick 15-min delivery', 'Healthy Chef Bowls', 'Late Night Bites'],
    sampleUseCase: 'Group feast and daily meal express',
  },
  {
    keywords: ['clean', 'cleaning', 'deep clean', 'maid', 'sanitize', 'house clean', 'home clean'],
    category: 'cleaning',
    type: 'service',
    defaultRefinements: ['Full 2BHK/3BHK Deep Clean', 'Kitchen Degreasing', 'Bathroom Descaling', 'Sofa Steam Clean'],
    sampleUseCase: 'Professional home hygiene and deep sanitization',
  },
  {
    keywords: ['ac', 'air conditioner', 'ac repair', 'cooling', 'service ac', 'gas refill'],
    category: 'home-services',
    type: 'service',
    defaultRefinements: ['Jet Pump Deep Wash', 'AC Gas Refill', 'Compressor Check', 'PCB Circuit Repair'],
    sampleUseCase: 'Air conditioning cooling efficiency restoration',
  },
  {
    keywords: ['code', 'python', 'tutor', 'mentor', 'learn', 'classes', 'education', 'maths'],
    category: 'education',
    type: 'service',
    defaultRefinements: ['Python for Beginners', 'Fullstack JS / React', 'Data Structures (DSA)', 'Interview Prep'],
    sampleUseCase: 'Interactive 1-on-1 coding mentorship',
  },
  {
    keywords: ['laundry', 'dry clean', 'iron', 'wash', 'clothes', 'press'],
    category: 'local-services',
    type: 'service',
    defaultRefinements: ['Doorstep Wash & Fold', 'Suit & Blazer Dry Clean', 'Steam Pressing', '24-Hour Express'],
    sampleUseCase: 'Doorstep garment care and laundry',
  },
  {
    keywords: ['backpack', 'bag', 'bagpack', 'commute', 'shopping'],
    category: 'shopping',
    type: 'product',
    defaultRefinements: ['Waterproof Tech 24L', 'Anti-Theft Commuter', 'Minimalist Office', 'Under ₹2,000'],
    sampleUseCase: 'Daily laptop and tech commuter gear',
  },
];

export function parseNaturalLanguageQuery(query: string): AIQueryParsed {
  const trimmed = (query || '').trim();
  const lower = trimmed.toLowerCase();

  if (!trimmed) {
    return {
      originalQuery: '',
      refinements: ['Plumber near me', 'Laptop under 50k', 'Cab to airport', 'Food for 4 people'],
      summaryText: 'Ask anything in plain English',
    };
  }

  // 1. Detect Budget
  let maxBudget: number | undefined;
  // Match patterns like "under 50k", "under 50000", "under ₹50,000", "< 50000", "below 2000"
  const kMatch = lower.match(/(?:under|below|<|within|upto|budget)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch) {
    maxBudget = parseFloat(kMatch[1]) * 1000;
  } else {
    const directMatch = lower.match(/(?:under|below|<|within|upto|budget)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)/i);
    if (directMatch) {
      const numStr = directMatch[1].replace(/,/g, '');
      const parsed = parseFloat(numStr);
      if (!isNaN(parsed)) {
        maxBudget = parsed;
      }
    }
  }

  // 2. Detect Category & Type Intent
  let detectedCategory: CategorySlug | undefined;
  let detectedType: ItemType | undefined;
  let useCase: string | undefined;
  let refinements: string[] = [];

  for (const pattern of INTENT_PATTERNS) {
    const hasKeyword = pattern.keywords.some((kw) => lower.includes(kw));
    if (hasKeyword) {
      detectedCategory = pattern.category;
      detectedType = pattern.type;
      useCase = pattern.sampleUseCase;
      refinements = pattern.defaultRefinements;
      break;
    }
  }

  // 3. Detect Urgency & Priority
  let urgency: 'immediate' | 'today' | 'flexible' = 'flexible';
  if (lower.includes('emergency') || lower.includes('urgent') || lower.includes('sos') || lower.includes('now') || lower.includes('fast') || lower.includes('quick')) {
    urgency = 'immediate';
  } else if (lower.includes('today') || lower.includes('tonight') || lower.includes('near me') || lower.includes('nearby')) {
    urgency = 'today';
  }

  let priority: 'value' | 'speed' | 'quality' | 'proximity' = 'value';
  if (lower.includes('cheapest') || lower.includes('cheap') || lower.includes('best value') || lower.includes('budget') || maxBudget) {
    priority = 'value';
  } else if (lower.includes('near me') || lower.includes('nearby') || lower.includes('closest')) {
    priority = 'proximity';
  } else if (lower.includes('fastest') || lower.includes('quick') || lower.includes('express') || urgency === 'immediate') {
    priority = 'speed';
  } else if (lower.includes('best') || lower.includes('top rated') || lower.includes('pro')) {
    priority = 'quality';
  }

  // 4. Construct Natural Language Summary
  const parts: string[] = [];
  if (detectedCategory) {
    parts.push(`Category: ${detectedCategory.toUpperCase()}`);
  }
  if (maxBudget) {
    parts.push(`Budget: ₹${maxBudget.toLocaleString('en-IN')}`);
  }
  if (priority) {
    parts.push(`Priority: ${priority.charAt(0).toUpperCase() + priority.slice(1)}`);
  }
  if (urgency !== 'flexible') {
    parts.push(`Urgency: ${urgency.charAt(0).toUpperCase() + urgency.slice(1)}`);
  }

  const summaryText = parts.length > 0 ? parts.join(' • ') : `Searching across all categories`;

  if (refinements.length === 0) {
    refinements = ['Best rated', 'Closest to me', 'Best value', 'Instant availability'];
  }

  return {
    originalQuery: trimmed,
    detectedCategory,
    detectedType,
    maxBudget,
    urgency,
    useCase,
    priority,
    refinements,
    summaryText,
  };
}

export function generateReasoningText(
  item: { price: number; rating: number; distanceKm: number; isBestValue?: boolean; name: string },
  queryParsed: AIQueryParsed
): string {
  const reasons: string[] = [];

  if (queryParsed.maxBudget && item.price <= queryParsed.maxBudget) {
    const diff = queryParsed.maxBudget - item.price;
    if (diff > 0) {
      reasons.push(`₹${diff.toLocaleString('en-IN')} below your target budget of ₹${queryParsed.maxBudget.toLocaleString('en-IN')}`);
    } else {
      reasons.push(`Precisely fits your ₹${queryParsed.maxBudget.toLocaleString('en-IN')} budget`);
    }
  }

  if (item.distanceKm <= 2.0) {
    reasons.push(`Only ${item.distanceKm} km away for rapid arrival`);
  }

  if (item.rating >= 4.8) {
    reasons.push(`Verified ${item.rating}★ customer satisfaction`);
  }

  if (item.isBestValue && !queryParsed.maxBudget) {
    reasons.push(`Ranked as best value in local service benchmark`);
  }

  if (reasons.length === 0) {
    return `Matches your search criteria with verified local availability.`;
  }

  return `Recommended because it ${reasons.join(', and ')}.`;
}
