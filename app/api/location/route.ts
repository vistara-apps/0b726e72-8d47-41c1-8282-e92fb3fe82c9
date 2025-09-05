import { NextRequest, NextResponse } from 'next/server';
import { LocationData } from '@/lib/types';

// Mock reverse geocoding service
const MOCK_LOCATIONS: Record<string, LocationData> = {
  'california': {
    state: 'California',
    city: 'San Francisco',
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  'newyork': {
    state: 'New York',
    city: 'New York City',
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  'texas': {
    state: 'Texas',
    city: 'Austin',
    coordinates: { lat: 30.2672, lng: -97.7431 }
  },
  'florida': {
    state: 'Florida',
    city: 'Miami',
    coordinates: { lat: 25.7617, lng: -80.1918 }
  }
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lat, lng } = body;

    if (typeof lat !== 'number' || typeof lng !== 'number') {
      return NextResponse.json(
        { error: 'Invalid coordinates provided' },
        { status: 400 }
      );
    }

    // In a real app, you would use a reverse geocoding service like:
    // - Google Maps Geocoding API
    // - Mapbox Geocoding API
    // - OpenStreetMap Nominatim
    
    // For demo purposes, we'll determine location based on rough coordinates
    let locationData: LocationData;

    if (lat >= 32.5 && lat <= 42 && lng >= -124.4 && lng <= -114.1) {
      locationData = MOCK_LOCATIONS.california;
    } else if (lat >= 40.4 && lat <= 45.0 && lng >= -79.8 && lng <= -71.8) {
      locationData = MOCK_LOCATIONS.newyork;
    } else if (lat >= 25.8 && lat <= 36.5 && lng >= -106.6 && lng <= -93.5) {
      locationData = MOCK_LOCATIONS.texas;
    } else if (lat >= 24.4 && lat <= 31.0 && lng >= -87.6 && lng <= -80.0) {
      locationData = MOCK_LOCATIONS.florida;
    } else {
      // Default to California for unknown locations
      locationData = MOCK_LOCATIONS.california;
    }

    // Update with actual coordinates
    locationData = {
      ...locationData,
      coordinates: { lat, lng }
    };

    return NextResponse.json({ location: locationData });
  } catch (error) {
    console.error('Error processing location:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get('state');

    if (!state) {
      return NextResponse.json(
        { error: 'State parameter is required' },
        { status: 400 }
      );
    }

    const locationKey = state.toLowerCase().replace(/\s+/g, '');
    const locationData = MOCK_LOCATIONS[locationKey] || MOCK_LOCATIONS.california;

    return NextResponse.json({ location: locationData });
  } catch (error) {
    console.error('Error fetching location data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
