import { LocationInfo } from '../catalog/types';

export async function requestDeviceGPSCoords(): Promise<{ lat: number; lng: number }> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error('Geolocation is not supported by your browser');
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        let msg = 'Unable to retrieve your location.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission was denied. Please allow location access in your browser settings.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'Location information is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out.';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 10000,
      }
    );
  });
}

export async function reverseGeocodeGPS(lat: number, lng: number): Promise<LocationInfo> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent': 'YEVIA-SuperApp/1.0',
        },
      }
    );

    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      
      const suburb = addr.suburb || addr.neighbourhood || addr.residential || addr.road || addr.village || addr.quarter || 'Central Area';
      const city = addr.city || addr.town || addr.state_district || addr.county || 'Bengaluru';
      const state = addr.state || 'Karnataka';
      const country = addr.country || 'India';

      return {
        id: `geo-${Date.now()}`,
        name: `${suburb}, ${city}`,
        city,
        state,
        country,
        isCurrent: true,
        coordinates: { lat, lng },
      };
    }
  } catch (err) {
    console.warn('Nominatim reverse geocode notice:', err);
  }

  // Fallback inferred location
  return {
    id: `geo-${Date.now()}`,
    name: `Detected Area (${lat.toFixed(3)}°, ${lng.toFixed(3)}°)`,
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    isCurrent: true,
    coordinates: { lat, lng },
  };
}
