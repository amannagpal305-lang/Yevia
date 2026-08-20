import { CATALOG_ITEMS, CATEGORIES, POPULAR_LOCATIONS } from './data';
import { CatalogItem, CategoryInfo, LocationInfo, SearchFilters } from './types';
import { parseNaturalLanguageQuery, generateReasoningText } from './ai-intent';

export interface SearchResult {
  items: CatalogItem[];
  bestMatch: CatalogItem | null;
  totalCount: number;
  aiInterpretation: ReturnType<typeof parseNaturalLanguageQuery>;
  categoryInfo?: CategoryInfo;
}

export class CatalogService {
  /**
   * Search and filter items with natural-language understanding
   */
  static search(filters: SearchFilters = {}): SearchResult {
    const rawQuery = filters.query || '';
    const aiParsed = parseNaturalLanguageQuery(rawQuery);

    let effectiveCategory = filters.category;
    if (!effectiveCategory || effectiveCategory === 'all') {
      if (aiParsed.detectedCategory) {
        effectiveCategory = aiParsed.detectedCategory;
      }
    }

    const effectiveType = filters.type && filters.type !== 'all' ? filters.type : aiParsed.detectedType;

    // Filter items
    let filtered = CATALOG_ITEMS.filter((item) => {
      // Category filter
      if (effectiveCategory && effectiveCategory !== 'all' && item.category !== effectiveCategory) {
        return false;
      }

      // Type filter (product / service)
      if (effectiveType && item.type !== effectiveType) {
        return false;
      }

      // Max Budget / Price filter
      const maxPriceLimit = filters.maxPrice ?? aiParsed.maxBudget;
      if (maxPriceLimit && item.price > maxPriceLimit) {
        return false;
      }

      if (filters.minPrice && item.price < filters.minPrice) {
        return false;
      }

      // Distance filter
      if (filters.maxDistanceKm && item.distanceKm > filters.maxDistanceKm) {
        return false;
      }

      // Min Rating
      if (filters.minRating && item.rating < filters.minRating) {
        return false;
      }

      // Availability
      if (filters.availability && filters.availability !== 'all') {
        if (!item.availability.toLowerCase().includes(filters.availability.toLowerCase())) {
          return false;
        }
      }

      // Text match query if provided
      if (rawQuery.trim()) {
        const qTerms = rawQuery.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
        const searchableText = `${item.name} ${item.shortDescription} ${item.fullDescription} ${item.categoryName} ${item.subCategory || ''} ${item.provider.name} ${item.tags.join(' ')}`.toLowerCase();

        // Check if query matches category directly or any term matches
        const matchesCategory = item.category.toLowerCase().includes(rawQuery.toLowerCase());
        const hasTermMatch = qTerms.some((t) => searchableText.includes(t));

        if (!matchesCategory && !hasTermMatch && !aiParsed.detectedCategory) {
          return false;
        }
      }

      return true;
    });

    // Score & Sort items
    const sortBy = filters.sortBy || (aiParsed.priority === 'speed' ? 'fastest' : aiParsed.priority === 'proximity' ? 'closest' : 'recommended');

    filtered.sort((a, b) => {
      if (sortBy === 'cheapest') {
        return a.price - b.price;
      }
      if (sortBy === 'closest') {
        return a.distanceKm - b.distanceKm;
      }
      if (sortBy === 'highest_rated') {
        return b.rating - a.rating;
      }
      if (sortBy === 'fastest') {
        return a.distanceKm - b.distanceKm;
      }

      // Default 'recommended' composite score
      let scoreA = a.rating * 10 - a.distanceKm * 2;
      let scoreB = b.rating * 10 - b.distanceKm * 2;

      if (a.isBestValue) scoreA += 15;
      if (b.isBestValue) scoreB += 15;
      if (a.isTopRated) scoreA += 10;
      if (b.isTopRated) scoreB += 10;

      // Budget adherence boost
      if (aiParsed.maxBudget) {
        if (a.price <= aiParsed.maxBudget) scoreA += 20;
        if (b.price <= aiParsed.maxBudget) scoreB += 20;
      }

      return scoreB - scoreA;
    });

    // Determine Best Match with dynamic AI reasoning
    let bestMatch: CatalogItem | null = null;
    if (filtered.length > 0) {
      bestMatch = { ...filtered[0] };
      bestMatch.recommendationReason = generateReasoningText(bestMatch, aiParsed);
    }

    const categoryInfo = effectiveCategory && effectiveCategory !== 'all'
      ? CATEGORIES.find((c) => c.slug === effectiveCategory)
      : undefined;

    return {
      items: filtered,
      bestMatch,
      totalCount: filtered.length,
      aiInterpretation: aiParsed,
      categoryInfo,
    };
  }

  /**
   * Get single item by ID or Slug
   */
  static getItemById(idOrSlug: string): CatalogItem | null {
    const item = CATALOG_ITEMS.find((i) => i.id === idOrSlug || i.slug === idOrSlug);
    return item ? { ...item } : null;
  }

  /**
   * Get similar alternatives for comparison
   */
  static getSimilarItems(item: CatalogItem, limit = 3): CatalogItem[] {
    return CATALOG_ITEMS.filter((i) => i.id !== item.id && (i.category === item.category || i.type === item.type)).slice(0, limit);
  }

  /**
   * Get all categories
   */
  static getAllCategories(): CategoryInfo[] {
    return CATEGORIES;
  }

  /**
   * Get locations
   */
  static getLocations(): LocationInfo[] {
    return POPULAR_LOCATIONS;
  }
}
