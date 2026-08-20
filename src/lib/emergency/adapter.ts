import { prisma } from '../prisma';
import { EmergencyType } from '../types';

export interface EmergencyDispatchResult {
  requestId: string;
  status: string;
  dispatchedTeam: string;
  etaMins: number;
}

export class EmergencyServiceAdapter {
  static async triggerEmergency(
    userId: string,
    type: EmergencyType = 'SOS',
    latitude?: number,
    longitude?: number,
    notes?: string
  ): Promise<EmergencyDispatchResult> {
    const reqRecord = await prisma.emergencyRequest.create({
      data: {
        userId,
        type,
        latitude: latitude || 25.7781,
        longitude: longitude || -80.1313,
        status: 'DISPATCHED',
        notes: notes || 'Instant SOS activated by user',
      },
    });

    return {
      requestId: reqRecord.id,
      status: 'DISPATCHED',
      dispatchedTeam: 'YEVIA Rapid Response Security & Medical Unit',
      etaMins: 4,
    };
  }
}
