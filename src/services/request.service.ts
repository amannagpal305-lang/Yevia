import { ServiceBookingRequest, RequestStatus, RequestTimelineEvent } from '@/lib/models';
import { CatalogItem } from '@/lib/catalog/types';
import { PricingService } from './pricing.service';

const INITIAL_MOCK_REQUESTS: ServiceBookingRequest[] = [
  {
    id: 'REQ-2026-8941',
    userId: 'user-default',
    itemId: 'item-home-01',
    itemName: 'Jet Pump Split AC Deep Servicing & Gas Refill',
    itemType: 'service',
    category: 'home-services',
    categoryName: 'Home Services',
    provider: {
      id: 'p-quickfix',
      name: 'QuickFix Pro Masters',
      logo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=150&auto=format&fit=crop&q=80',
      rating: 4.85,
      phone: '+91 98450 12345',
      isVerified: true,
    },
    status: 'IN_PROGRESS',
    scheduledDate: 'Today',
    scheduledTimeSlot: 'Within 30 mins',
    location: {
      name: 'Indiranagar 100ft Road',
      addressLine: '#402 Palm View, 12th Main',
      city: 'Bengaluru',
    },
    priceDetails: PricingService.calculateBreakdown(599, 'INR', 'starting_at'),
    userNotes: 'Master bedroom split AC not cooling properly.',
    timeline: [
      {
        status: 'PENDING',
        title: 'Request Created',
        description: 'Order details captured and verified by YEVIA Core Engine',
        timestamp: '12:15 PM',
        isDone: true,
      },
      {
        status: 'PROVIDER_FOUND',
        title: 'Provider Assigned',
        description: 'QuickFix Pro Masters accepted dispatch',
        timestamp: '12:18 PM',
        isDone: true,
      },
      {
        status: 'CONFIRMED',
        title: 'Booking Confirmed',
        description: 'Technician on way with pressure jet tools',
        timestamp: '12:22 PM',
        isDone: true,
      },
      {
        status: 'IN_PROGRESS',
        title: 'Technician In Transit',
        description: 'Live GPS ETA: 8 minutes away',
        timestamp: '12:35 PM',
        isDone: true,
      },
      {
        status: 'COMPLETED',
        title: 'Service Completed',
        description: 'Quality check and warranty activation',
        timestamp: 'Expected 1:30 PM',
        isDone: false,
      },
    ],
    createdAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'REQ-2026-8940',
    userId: 'user-default',
    itemId: 'item-plumb-01',
    itemName: 'Emergency Pipe & Tap Leak Repair',
    itemType: 'service',
    category: 'plumbing',
    categoryName: 'Plumbing',
    provider: {
      id: 'p-aquacare',
      name: 'AquaCare Elite Plumbing',
      logo: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=150&auto=format&fit=crop&q=80',
      rating: 4.92,
      phone: '+91 98450 99881',
      isVerified: true,
    },
    status: 'COMPLETED',
    scheduledDate: 'Yesterday',
    scheduledTimeSlot: 'Immediate Dispatch',
    location: {
      name: 'Indiranagar 100ft Road',
      addressLine: '#402 Palm View, 12th Main',
      city: 'Bengaluru',
    },
    priceDetails: PricingService.calculateBreakdown(499, 'INR', 'starting_at'),
    userNotes: 'Main bathroom tap high pressure leak.',
    timeline: [
      {
        status: 'PENDING',
        title: 'Request Created',
        description: 'Emergency plumbing alert broadcasted',
        timestamp: 'Yesterday 3:00 PM',
        isDone: true,
      },
      {
        status: 'CONFIRMED',
        title: 'Provider Dispatched',
        description: 'Master plumber arrived in 18 minutes',
        timestamp: 'Yesterday 3:18 PM',
        isDone: true,
      },
      {
        status: 'COMPLETED',
        title: 'Work Completed & Sealed',
        description: '60-Day YEVIA guarantee active',
        timestamp: 'Yesterday 3:55 PM',
        isDone: true,
      },
    ],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
  },
];

export class RequestService {
  private static STORAGE_KEY = 'yevia_user_requests';

  static getRequests(): ServiceBookingRequest[] {
    if (typeof window === 'undefined') return INITIAL_MOCK_REQUESTS;
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    return INITIAL_MOCK_REQUESTS;
  }

  static saveRequests(requests: ServiceBookingRequest[]) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(requests));
    } catch (e) {}
  }

  static createRequest(
    item: CatalogItem,
    scheduledDate = 'Tomorrow',
    scheduledTimeSlot = '10:00 AM - 12:00 PM',
    locationName = 'Indiranagar, Bengaluru',
    userNotes = ''
  ): ServiceBookingRequest {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const requestId = `REQ-2026-${randomNum}`;

    const timeline: RequestTimelineEvent[] = [
      {
        status: 'PENDING',
        title: 'Request Created',
        description: 'Request captured and queued for verified provider confirmation',
        timestamp: 'Just now',
        isDone: true,
      },
      {
        status: 'PROVIDER_FOUND',
        title: 'Provider Matching',
        description: `Matching with ${item.provider.name} in your vicinity`,
        timestamp: 'In progress',
        isDone: true,
      },
      {
        status: 'CONFIRMED',
        title: 'Booking Confirmed',
        description: 'Arrival slot reserved and locked with price guarantee',
        timestamp: 'Pending',
        isDone: false,
      },
      {
        status: 'COMPLETED',
        title: 'Service Completed',
        description: 'Final invoice and rewards disbursement',
        timestamp: 'Pending',
        isDone: false,
      },
    ];

    const newRequest: ServiceBookingRequest = {
      id: requestId,
      userId: 'user-default',
      itemId: item.id,
      itemName: item.name,
      itemType: item.type,
      category: item.category,
      categoryName: item.categoryName,
      provider: {
        id: item.provider.id,
        name: item.provider.name,
        logo: item.provider.logo,
        rating: item.provider.rating,
        isVerified: item.provider.isVerified,
      },
      status: 'CONFIRMED',
      scheduledDate,
      scheduledTimeSlot,
      location: {
        name: locationName,
        addressLine: '#402 Palm View, 12th Main, Indiranagar',
        city: 'Bengaluru',
      },
      priceDetails: PricingService.calculateBreakdown(item.price, item.currency, item.priceUnit),
      userNotes,
      timeline,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const existing = this.getRequests();
    const updated = [newRequest, ...existing];
    this.saveRequests(updated);

    return newRequest;
  }

  static cancelRequest(requestId: string): boolean {
    const existing = this.getRequests();
    const updated = existing.map((r) => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'CANCELLED' as RequestStatus,
          timeline: [
            ...r.timeline,
            {
              status: 'CANCELLED' as RequestStatus,
              title: 'Cancelled by User',
              description: 'Booking cancelled with zero penalty charge',
              timestamp: 'Just now',
              isDone: true,
            },
          ],
        };
      }
      return r;
    });
    this.saveRequests(updated);
    return true;
  }

  static getRequestById(requestId: string): ServiceBookingRequest | null {
    const all = this.getRequests();
    return all.find((r) => r.id === requestId) || null;
  }
}
