import { CategorySlug, ItemType } from '../catalog/types';

export interface UserPreferences {
  preferredLocationId?: string;
  preferredCity?: string;
  budgetPreference: 'budget' | 'balanced' | 'premium';
  preferredCategories: CategorySlug[];
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  currency: 'INR' | 'USD';
}

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'SERVICE_PROVIDER' | 'ADMIN';
  avatarUrl?: string;
  walletBalance: number;
  coinsBalance: number;
  preferences: UserPreferences;
  createdAt: string;
}

export interface PriceBreakdown {
  basePrice: number;
  platformFee: number;
  taxes: number; // 18% GST or local tax
  discount: number;
  coinsReward: number;
  estimatedTotal: number;
  currency: 'INR' | 'USD';
  priceUnit: string;
  isTransparent: boolean;
}

export type VerificationLevel = 'UNVERIFIED' | 'BASIC_ID_VERIFIED' | 'GOVERNMENT_CERTIFIED_PRO' | 'YEVIA_MASTER_PARTNER';

export interface ProviderProfileModel {
  id: string;
  name: string;
  businessName?: string;
  logo: string;
  coverImage?: string;
  description: string;
  category: CategorySlug;
  services: string[];
  products: string[];
  city: string;
  area: string;
  coordinates: { lat: number; lng: number };
  rating: number;
  reviewCount: number;
  verificationStatus: boolean;
  verificationLevel: VerificationLevel;
  lastVerifiedAt: string;
  responseRate: string;
  completedCount: number;
  isAvailableToday: boolean;
  phone?: string;
  emergencyAvailable?: boolean;
}

export type RequestStatus =
  | 'PENDING'
  | 'PROVIDER_FOUND'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export interface RequestTimelineEvent {
  status: RequestStatus;
  title: string;
  description: string;
  timestamp: string;
  isDone: boolean;
}

export interface ServiceBookingRequest {
  id: string; // e.g. "REQ-2026-8941"
  userId: string;
  itemId: string;
  itemName: string;
  itemType: ItemType;
  category: CategorySlug;
  categoryName: string;
  provider: {
    id: string;
    name: string;
    logo: string;
    rating: number;
    phone?: string;
    isVerified: boolean;
  };
  status: RequestStatus;
  scheduledDate: string;
  scheduledTimeSlot: string;
  location: {
    name: string;
    addressLine: string;
    city: string;
  };
  priceDetails: PriceBreakdown;
  userNotes?: string;
  timeline: RequestTimelineEvent[];
  createdAt: string;
  updatedAt: string;
}

export type NotificationType =
  | 'BOOKING'
  | 'PROVIDER_MSG'
  | 'SEARCH_UPDATE'
  | 'PRICE_ALERT'
  | 'AVAILABILITY_ALERT'
  | 'INFO';

export interface NotificationItem {
  id: string;
  userId?: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  timestamp: string;
  link?: string;
  requestId?: string;
}

export interface InformationReport {
  id: string;
  itemId: string;
  itemName: string;
  providerId: string;
  issueType: 'INCORRECT_PRICE' | 'WRONG_LOCATION' | 'UNAVAILABLE_SERVICE' | 'MISLEADING_INFO' | 'OTHER';
  description: string;
  submittedBy?: string;
  timestamp: string;
  status: 'PENDING_REVIEW' | 'VERIFIED_CORRECTED' | 'DISMISSED';
}

export interface RecommendationScore {
  totalScore: number; // 0 to 100
  criteriaScores: {
    relevance: number;
    budgetMatch: number;
    proximity: number;
    ratingQuality: number;
    availability: number;
    userPreferenceBonus: number;
  };
  checklistReasons: string[];
}

export interface ParsedSearchIntent {
  rawQuery: string;
  category?: CategorySlug;
  categoryLabel?: string;
  service?: string;
  pricePreference: 'cheap' | 'balanced' | 'premium' | 'any';
  maxBudget?: number;
  locationText: string;
  datePreference: 'today' | 'tomorrow' | 'this_week' | 'flexible';
  urgency: 'immediate' | 'today' | 'flexible';
  isEditedByUser?: boolean;
}
