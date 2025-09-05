'use client';

import { useState, useEffect } from 'react';
import { MapPin, RefreshCw } from 'lucide-react';
import { getCurrentLocation } from '@/lib/utils';
import { SAMPLE_LEGAL_GUIDES } from '@/lib/constants';
import { LegalGuide, LocationData } from '@/lib/types';
import { InfoCard } from './InfoCard';

interface LocationAwareGuideDisplayProps {
  language: 'en' | 'es';
  onLocationChange: (location: LocationData) => void;
}

export function LocationAwareGuideDisplay({ 
  language, 
  onLocationChange 
}: LocationAwareGuideDisplayProps) {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [guide, setGuide] = useState<LegalGuide | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLocationAndGuide = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const locationData = await getCurrentLocation();
      setLocation(locationData);
      onLocationChange(locationData);
      
      // Load guide for the detected state and language
      const guideKey = `${locationData.state.toLowerCase()}-${language}`;
      const legalGuide = SAMPLE_LEGAL_GUIDES[guideKey];
      
      if (legalGuide) {
        setGuide(legalGuide);
      } else {
        // Fallback to California guide if state-specific guide not available
        const fallbackKey = `california-${language}`;
        setGuide(SAMPLE_LEGAL_GUIDES[fallbackKey]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get location');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocationAndGuide();
  }, [language]);

  if (loading) {
    return (
      <div className="glass-card p-8 text-center">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-white" />
        <p className="text-white">Detecting your location...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-red-300 mb-4">{error}</p>
        <button
          onClick={loadLocationAndGuide}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!location || !guide) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-white mb-4">Unable to load legal guide</p>
        <button
          onClick={loadLocationAndGuide}
          className="btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-semibold text-white">
              {location.state} - {location.city}
            </h2>
          </div>
          <button
            onClick={loadLocationAndGuide}
            className="btn-secondary"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
        <p className="text-white text-opacity-70">
          {language === 'en' 
            ? 'Legal guide automatically loaded for your current location'
            : 'Guía legal cargada automáticamente para su ubicación actual'
          }
        </p>
      </div>

      <InfoCard variant="guide" title={language === 'en' ? 'Your Legal Rights' : 'Sus Derechos Legales'}>
        <div className="whitespace-pre-line">{guide.content}</div>
      </InfoCard>

      <InfoCard variant="script" title={language === 'en' ? 'What to Say' : 'Qué Decir'}>
        <div className="bg-white bg-opacity-10 p-4 rounded-lg">
          <p className="font-medium text-white">{guide.script}</p>
        </div>
      </InfoCard>

      <InfoCard variant="warning" title={language === 'en' ? 'Do NOT Say' : 'NO Diga'}>
        <ul className="space-y-2">
          {guide.doNotSay.map((phrase, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-400 rounded-full"></span>
              <span>"{phrase}"</span>
            </li>
          ))}
        </ul>
      </InfoCard>
    </div>
  );
}
