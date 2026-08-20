export type Role = 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'SERVICE_PROVIDER' | 'ADMIN';
export const Role = {
  CUSTOMER: 'CUSTOMER' as const,
  PREMIUM_CUSTOMER: 'PREMIUM_CUSTOMER' as const,
  SERVICE_PROVIDER: 'SERVICE_PROVIDER' as const,
  ADMIN: 'ADMIN' as const,
};

export type EmergencyType = 'SOS' | 'ACCIDENT' | 'TOWING' | 'MEDICAL';
export const EmergencyType = {
  SOS: 'SOS' as const,
  ACCIDENT: 'ACCIDENT' as const,
  TOWING: 'TOWING' as const,
  MEDICAL: 'MEDICAL' as const,
};

export type EmergencyStatus = 'TRIGGERED' | 'DISPATCHED' | 'RESOLVED' | 'CANCELLED';
export const EmergencyStatus = {
  TRIGGERED: 'TRIGGERED' as const,
  DISPATCHED: 'DISPATCHED' as const,
  RESOLVED: 'RESOLVED' as const,
  CANCELLED: 'CANCELLED' as const,
};

export type ServiceCategoryType = 'TRAVEL' | 'HOME' | 'FOOD' | 'LIFESTYLE' | 'EMERGENCY';
export const ServiceCategoryType = {
  TRAVEL: 'TRAVEL' as const,
  HOME: 'HOME' as const,
  FOOD: 'FOOD' as const,
  LIFESTYLE: 'LIFESTYLE' as const,
  EMERGENCY: 'EMERGENCY' as const,
};

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export const BookingStatus = {
  PENDING: 'PENDING' as const,
  CONFIRMED: 'CONFIRMED' as const,
  IN_PROGRESS: 'IN_PROGRESS' as const,
  COMPLETED: 'COMPLETED' as const,
  CANCELLED: 'CANCELLED' as const,
};

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
export const PaymentStatus = {
  PENDING: 'PENDING' as const,
  COMPLETED: 'COMPLETED' as const,
  FAILED: 'FAILED' as const,
  REFUNDED: 'REFUNDED' as const,
};

export type PaymentMethod = 'WALLET' | 'CARD' | 'BANK' | 'MOCK_STRIPE';
export const PaymentMethod = {
  WALLET: 'WALLET' as const,
  CARD: 'CARD' as const,
  BANK: 'BANK' as const,
  MOCK_STRIPE: 'MOCK_STRIPE' as const,
};
