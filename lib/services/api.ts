import { LegalGuide, LocationData, ShareableCard, EmergencyContact } from '@/lib/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Legal Guides API
  async getLegalGuide(state: string, language: 'en' | 'es'): Promise<LegalGuide> {
    const params = new URLSearchParams({ state, language });
    const response = await this.request<{ guide: LegalGuide }>(`/legal-guides?${params}`);
    return response.guide;
  }

  async createLegalGuide(guide: Omit<LegalGuide, 'guideId' | 'lastUpdated'>): Promise<LegalGuide> {
    const response = await this.request<{ guide: LegalGuide }>('/legal-guides', {
      method: 'POST',
      body: JSON.stringify(guide),
    });
    return response.guide;
  }

  // Location API
  async getLocationFromCoordinates(lat: number, lng: number): Promise<LocationData> {
    const response = await this.request<{ location: LocationData }>('/location', {
      method: 'POST',
      body: JSON.stringify({ lat, lng }),
    });
    return response.location;
  }

  async getLocationByState(state: string): Promise<LocationData> {
    const params = new URLSearchParams({ state });
    const response = await this.request<{ location: LocationData }>(`/location?${params}`);
    return response.location;
  }

  // Cards API
  async createCard(cardData: Omit<ShareableCard, 'id' | 'generatedAt'>): Promise<ShareableCard> {
    const response = await this.request<{ card: ShareableCard }>('/cards', {
      method: 'POST',
      body: JSON.stringify(cardData),
    });
    return response.card;
  }

  async getCard(cardId: string): Promise<ShareableCard> {
    const params = new URLSearchParams({ id: cardId });
    const response = await this.request<{ card: ShareableCard }>(`/cards?${params}`);
    return response.card;
  }

  async getAllCards(): Promise<ShareableCard[]> {
    const response = await this.request<{ cards: ShareableCard[] }>('/cards');
    return response.cards;
  }

  async updateCard(cardId: string, updates: Partial<ShareableCard>): Promise<ShareableCard> {
    const response = await this.request<{ card: ShareableCard }>('/cards', {
      method: 'PUT',
      body: JSON.stringify({ id: cardId, ...updates }),
    });
    return response.card;
  }

  async deleteCard(cardId: string): Promise<void> {
    const params = new URLSearchParams({ id: cardId });
    await this.request(`/cards?${params}`, {
      method: 'DELETE',
    });
  }

  // Alerts API
  async sendAlert(alertData: {
    userId: string;
    location: LocationData;
    message: string;
    contacts: EmergencyContact[];
    timestamp?: string;
  }): Promise<{
    alert: any;
    notifications: {
      successful: any[];
      failed: any[];
      total: number;
      successCount: number;
    };
  }> {
    const response = await this.request<{
      alert: any;
      notifications: {
        successful: any[];
        failed: any[];
        total: number;
        successCount: number;
      };
    }>('/alerts', {
      method: 'POST',
      body: JSON.stringify(alertData),
    });
    return response;
  }

  async getAlertHistory(userId: string): Promise<any[]> {
    const params = new URLSearchParams({ userId });
    const response = await this.request<{ alerts: any[] }>(`/alerts?${params}`);
    return response.alerts;
  }
}

export const apiService = new ApiService();
