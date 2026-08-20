import { NotificationItem, NotificationType } from '@/lib/models';

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'AC Servicing Confirmed',
    message: 'QuickFix Pro Masters accepted your booking (REQ-2026-8941). Technician ETA: 8 minutes.',
    type: 'BOOKING',
    isRead: false,
    timestamp: '10 mins ago',
    requestId: 'REQ-2026-8941',
  },
  {
    id: 'notif-2',
    title: 'Price Drop on ZenBook Pro 15',
    message: 'ZenBook Developer Edition is now ₹47,990 (₹11,000 off) in Electronics.',
    type: 'PRICE_ALERT',
    isRead: false,
    timestamp: '2 hours ago',
    link: '/item/item-elec-01',
  },
  {
    id: 'notif-3',
    title: 'Emergency Plumbing Completed',
    message: 'Your pipe repair with AquaCare Elite has been completed. 60-day warranty active.',
    type: 'BOOKING',
    isRead: true,
    timestamp: 'Yesterday',
    requestId: 'REQ-2026-8940',
  },
  {
    id: 'notif-4',
    title: 'Welcome to YEVIA Super-App',
    message: '₹50 wallet credit and 500 rewards coins have been added to your profile.',
    type: 'INFO',
    isRead: true,
    timestamp: '3 days ago',
  },
];

export class NotificationService {
  private static STORAGE_KEY = 'yevia_notifications';

  static getNotifications(): NotificationItem[] {
    if (typeof window === 'undefined') return INITIAL_NOTIFICATIONS;
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return INITIAL_NOTIFICATIONS;
  }

  static saveNotifications(items: NotificationItem[]) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }

  static addNotification(
    title: string,
    message: string,
    type: NotificationType = 'INFO',
    link?: string,
    requestId?: string
  ): NotificationItem {
    const newItem: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      isRead: false,
      timestamp: 'Just now',
      link,
      requestId,
    };

    const existing = this.getNotifications();
    const updated = [newItem, ...existing];
    this.saveNotifications(updated);
    return newItem;
  }

  static markAsRead(id: string) {
    const existing = this.getNotifications();
    const updated = existing.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    this.saveNotifications(updated);
  }

  static markAllAsRead() {
    const existing = this.getNotifications();
    const updated = existing.map((n) => ({ ...n, isRead: true }));
    this.saveNotifications(updated);
  }

  static clearAll() {
    this.saveNotifications([]);
  }
}
