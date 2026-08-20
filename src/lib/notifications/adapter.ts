import { prisma } from '../prisma';

export class NotificationServiceAdapter {
  static async sendNotification(userId: string, title: string, message: string, type = 'INFO') {
    // Store notification in DB
    return prisma.notification.create({
      data: {
        userId,
        title,
        message,
        type,
      },
    });
  }
}
