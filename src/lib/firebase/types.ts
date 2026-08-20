export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'PROVIDER' | 'ADMIN';
  createdAt?: number;
  updatedAt?: number;
}

export interface ServiceRequest {
  requestId: string;
  userId: string;
  service: string;
  title: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  images?: string[];
  status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  assignedProviderId?: string | null;
  createdAt?: number;
  updatedAt?: number;
}

export interface ServiceItem {
  serviceId: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image?: string;
  available: boolean;
  createdAt?: number;
  updatedAt?: number;
}

export interface OrderItem {
  orderId: string;
  userId: string;
  serviceId: string;
  providerId: string;
  amount: number;
  location: string;
  status: 'PLACED' | 'CONFIRMED' | 'DISPATCHED' | 'COMPLETED' | 'CANCELLED';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED';
  createdAt?: number;
  updatedAt?: number;
}

export interface ReviewRecord {
  reviewId: string;
  userId: string;
  targetId: string;
  rating: number;
  comment: string;
  createdAt?: number;
}
