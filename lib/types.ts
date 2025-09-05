export interface User {
  userId: string;
  preferredLanguage: 'en' | 'es';
  savedContacts: EmergencyContact[];
  locationEnabled: boolean;
  lastStateChecked: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface LegalGuide {
  guideId: string;
  state: string;
  language: 'en' | 'es';
  content: string;
  script: string;
  doNotSay: string[];
  lastUpdated: string;
}

export interface InteractionLog {
  logId: string;
  userId: string;
  timestamp: string;
  state: string;
  recordedFilePath?: string;
  sharedCardUrl?: string;
  alertSent: boolean;
}

export interface LocationData {
  state: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface ShareableCard {
  id: string;
  state: string;
  language: 'en' | 'es';
  keyRights: string[];
  emergencyScript: string;
  generatedAt: string;
}
