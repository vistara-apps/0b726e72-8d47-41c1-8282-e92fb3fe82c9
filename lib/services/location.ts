import { LocationData } from '@/lib/types';
import { apiService } from './api';

export class LocationService {
  private static instance: LocationService;
  private currentLocation: LocationData | null = null;
  private watchId: number | null = null;

  static getInstance(): LocationService {
    if (!LocationService.instance) {
      LocationService.instance = new LocationService();
    }
    return LocationService.instance;
  }

  async getCurrentLocation(): Promise<LocationData> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const locationData = await apiService.getLocationFromCoordinates(latitude, longitude);
            this.currentLocation = locationData;
            resolve(locationData);
          } catch (error) {
            console.error('Error getting location data:', error);
            // Fallback to default location
            const fallbackLocation: LocationData = {
              state: 'California',
              city: 'San Francisco',
              coordinates: { lat: position.coords.latitude, lng: position.coords.longitude }
            };
            this.currentLocation = fallbackLocation;
            resolve(fallbackLocation);
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          reject(this.getGeolocationError(error));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }

  async watchLocation(callback: (location: LocationData) => void): Promise<number> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      const watchId = navigator.geolocation.watchPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const locationData = await apiService.getLocationFromCoordinates(latitude, longitude);
            this.currentLocation = locationData;
            callback(locationData);
          } catch (error) {
            console.error('Error getting location data:', error);
          }
        },
        (error) => {
          console.error('Geolocation watch error:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000 // 1 minute
        }
      );

      this.watchId = watchId;
      resolve(watchId);
    });
  }

  stopWatchingLocation(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }

  getCachedLocation(): LocationData | null {
    return this.currentLocation;
  }

  async requestLocationPermission(): Promise<boolean> {
    try {
      const result = await navigator.permissions.query({ name: 'geolocation' });
      return result.state === 'granted';
    } catch (error) {
      // Fallback: try to get location directly
      try {
        await this.getCurrentLocation();
        return true;
      } catch {
        return false;
      }
    }
  }

  private getGeolocationError(error: GeolocationPositionError): Error {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return new Error('Location access denied by user');
      case error.POSITION_UNAVAILABLE:
        return new Error('Location information is unavailable');
      case error.TIMEOUT:
        return new Error('Location request timed out');
      default:
        return new Error('An unknown error occurred while retrieving location');
    }
  }

  // Utility method to calculate distance between two coordinates
  calculateDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.deg2rad(lat2 - lat1);
    const dLng = this.deg2rad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in kilometers
    return distance;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  // Check if user has moved significantly since last location update
  hasLocationChanged(newLocation: LocationData, threshold: number = 1): boolean {
    if (!this.currentLocation) return true;

    const distance = this.calculateDistance(
      this.currentLocation.coordinates.lat,
      this.currentLocation.coordinates.lng,
      newLocation.coordinates.lat,
      newLocation.coordinates.lng
    );

    return distance > threshold; // threshold in kilometers
  }
}

export const locationService = LocationService.getInstance();
