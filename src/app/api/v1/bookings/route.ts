import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';
import { CreateBookingSchema } from '@/lib/validations';
import { NotificationServiceAdapter } from '@/lib/notifications/adapter';

export async function GET(req: NextRequest) {
  const { authorized, user, errorReason } = RBACService.verifyAccess(req);

  if (!authorized || !user) {
    if (errorReason === 'FORBIDDEN') return ApiResponse.forbidden();
    return ApiResponse.unauthorized();
  }

  try {
    const isProvider = user.role === 'SERVICE_PROVIDER';
    const isAdmin = user.role === 'ADMIN';

    const bookings = await prisma.booking.findMany({
      where: isAdmin
        ? {}
        : isProvider
        ? { providerId: user.userId }
        : { customerId: user.userId },
      include: {
        service: true,
        customer: { select: { id: true, name: true, email: true, phone: true } },
        provider: { select: { id: true, name: true, phone: true } },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return ApiResponse.success(bookings, 'Bookings retrieved');
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}

export async function POST(req: NextRequest) {
  const { authorized, user, errorReason } = RBACService.verifyAccess(req);

  if (!authorized || !user) {
    if (errorReason === 'FORBIDDEN') return ApiResponse.forbidden();
    return ApiResponse.unauthorized();
  }

  try {
    const body = await req.json();
    const validated = CreateBookingSchema.parse(body);

    const service = await prisma.service.findUnique({
      where: { id: validated.serviceId },
    });

    if (!service) {
      return ApiResponse.notFound('Target service not found.');
    }

    if (service.isPremiumOnly && !RBACService.isPremiumUser(user.role)) {
      return ApiResponse.forbidden(
        'This service is exclusive to YEVIA Premium members. Upgrade your membership to proceed.'
      );
    }

    // Calculate prices & premium rewards
    const isPremium = RBACService.isPremiumUser(user.role);
    const discountAmount = isPremium ? Math.round(service.basePrice * 0.15 * 100) / 100 : 0.0;
    const totalPrice = Math.max(0, service.basePrice - discountAmount);
    const coinsEarned = Math.floor(totalPrice * (isPremium ? 10 : 5));

    // Create Booking
    const booking = await prisma.booking.create({
      data: {
        customerId: user.userId,
        providerId: validated.providerId,
        serviceId: service.id,
        addressId: validated.addressId,
        scheduledAt: validated.scheduledAt ? new Date(validated.scheduledAt) : new Date(),
        totalPrice,
        discountAmount,
        coinsEarned,
        isPremiumBooking: isPremium,
        notes: validated.notes,
        status: 'CONFIRMED',
      },
      include: {
        service: true,
      },
    });

    // Notify User
    await NotificationServiceAdapter.sendNotification(
      user.userId,
      'Booking Confirmed! 🎉',
      `Your booking for ${service.name} has been confirmed for $${totalPrice.toFixed(2)}.`
    );

    return ApiResponse.success(booking, 'Booking created successfully', 201);
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid booking parameters', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
