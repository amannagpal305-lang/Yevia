import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().optional(),
  role: z.enum(['CUSTOMER', 'PREMIUM_CUSTOMER', 'SERVICE_PROVIDER', 'ADMIN']).default('CUSTOMER'),
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const CreateBookingSchema = z.object({
  serviceId: z.string().uuid('Invalid service ID format'),
  providerId: z.string().uuid().optional(),
  addressId: z.string().uuid().optional(),
  scheduledAt: z.string().optional(), // ISO date string
  notes: z.string().max(500).optional(),
});

export const WalletTopupSchema = z.object({
  amount: z.number().positive('Top up amount must be greater than zero'),
  paymentMethod: z.enum(['CARD', 'BANK', 'MOCK_STRIPE']).default('MOCK_STRIPE'),
});

export const EmergencyRequestSchema = z.object({
  type: z.enum(['SOS', 'ACCIDENT', 'TOWING', 'MEDICAL']).default('SOS'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  notes: z.string().optional(),
});

export const AIChatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
  contextCategory: z.string().optional(),
});
