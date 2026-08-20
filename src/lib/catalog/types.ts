export type ItemType = 'product' | 'service';

export type CategorySlug =
  | 'travel'
  | 'food'
  | 'electronics'
  | 'home-services'
  | 'plumbing'
  | 'electrical'
  | 'cleaning'
  | 'repairs'
  | 'shopping'
  | 'local-services'
  | 'education'
  | 'other';

export interface Provider {
  id: string;
  name: string;
  logo: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  city: string;
  area: string;
  responseRate: string;
  completedCount: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface CatalogItem {
  id: string;
  type: ItemType;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  subCategory?: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice?: number;
  priceUnit: string; // 'flat', 'per_hour', 'starting_at', 'per_trip', 'per_item'
  currency: 'INR' | 'USD';
  rating: number;
  reviewCount: number;
  distanceKm: number;
  provider: Provider;
  images: string[];
  features: string[];
  specifications?: Record<string, string>;
  availability: 'Available Now' | 'In Stock' | 'Today' | 'Within 30 mins' | 'Scheduled Only' | 'Limited Availability';
  estimatedTime: string; // e.g. "15-20 mins", "Same Day", "Tomorrow", "1-2 hours"
  isBestValue?: boolean;
  isTopRated?: boolean;
  recommendationReason?: string;
  tags: string[];
  reviews: ReviewItem[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  iconName: string;
  description: string;
  itemCount: number;
  popularSearches: string[];
}

export interface LocationInfo {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  isCurrent: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface SearchFilters {
  query?: string;
  category?: CategorySlug | 'all';
  type?: ItemType | 'all';
  minPrice?: number;
  maxPrice?: number;
  maxDistanceKm?: number;
  minRating?: number;
  availability?: string | 'all';
  sortBy?: 'recommended' | 'cheapest' | 'closest' | 'highest_rated' | 'fastest';
  currency?: 'INR' | 'USD';
}

export interface AIQueryParsed {
  originalQuery: string;
  detectedCategory?: CategorySlug;
  detectedType?: ItemType;
  maxBudget?: number;
  urgency?: 'immediate' | 'today' | 'flexible';
  useCase?: string;
  priority?: 'value' | 'speed' | 'quality' | 'proximity';
  refinements: string[];
  summaryText: string;
}
