export interface GeoLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface RouteEstimate {
  distanceKm: number;
  durationMins: number;
  estimatedPrice: number;
}

export class MapsServiceAdapter {
  private static apiKey = process.env.MAPS_API_KEY;

  static async estimateRoute(origin: GeoLocation, destination: GeoLocation): Promise<RouteEstimate> {
    // Distance formula approximation for mock adapter
    const latDiff = Math.abs(origin.latitude - destination.latitude);
    const lonDiff = Math.abs(origin.longitude - destination.longitude);
    const estimatedKm = Math.max(1.5, Math.round((latDiff + lonDiff) * 111 * 10) / 10);
    const durationMins = Math.round(estimatedKm * 3 + 4);
    const estimatedPrice = Math.round((5 + estimatedKm * 1.8) * 100) / 100;

    return {
      distanceKm: estimatedKm,
      durationMins,
      estimatedPrice,
    };
  }
}
