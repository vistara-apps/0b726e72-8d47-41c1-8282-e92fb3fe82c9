'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { LocationAwareGuideDisplay } from '@/components/LocationAwareGuideDisplay';
import { EmergencyTools } from '@/components/EmergencyTools';
import { ShareableCardPreview } from '@/components/ShareableCardPreview';
import { LocationData, ShareableCard, InteractionLog } from '@/lib/types';
import { generateCardId } from '@/lib/utils';
import { SAMPLE_LEGAL_GUIDES } from '@/lib/constants';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  const [activeSection, setActiveSection] = useState('detection');
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [generatedCard, setGeneratedCard] = useState<ShareableCard | null>(null);
  const [interactionLogs, setInteractionLogs] = useState<InteractionLog[]>([]);

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleLocationChange = (location: LocationData) => {
    setCurrentLocation(location);
  };

  const handleRecordingStart = () => {
    console.log('Recording started');
  };

  const handleRecordingStop = (recordingData: any) => {
    const log: InteractionLog = {
      logId: `log_${Date.now()}`,
      userId: 'demo_user',
      timestamp: new Date().toISOString(),
      state: currentLocation?.state || 'Unknown',
      recordedFilePath: URL.createObjectURL(recordingData.blob),
      alertSent: false
    };
    
    setInteractionLogs(prev => [...prev, log]);
    console.log('Recording stopped and logged:', log);
  };

  const handleAlertSent = () => {
    console.log('Emergency alert sent');
  };

  const generateShareableCard = async () => {
    if (!currentLocation) return;
    
    try {
      // Import services dynamically to avoid SSR issues
      const { apiService } = await import('@/lib/services/api');
      
      // Get the legal guide for the current location
      const guide = await apiService.getLegalGuide(currentLocation.state, language);
      
      // Create the card via API
      const cardData = {
        state: currentLocation.state,
        language,
        keyRights: [
          language === 'en' ? 'Right to remain silent' : 'Derecho a permanecer en silencio',
          language === 'en' ? 'Right to refuse searches' : 'Derecho a rechazar registros',
          language === 'en' ? 'Right to ask if free to leave' : 'Derecho a preguntar si puede irse',
          language === 'en' ? 'Right to record interactions' : 'Derecho a grabar interacciones',
          language === 'en' ? 'Right to an attorney' : 'Derecho a un abogado'
        ],
        emergencyScript: guide?.script || (language === 'en' 
          ? '"I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave?"'
          : '"Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme?"'
        )
      };
      
      const card = await apiService.createCard(cardData);
      setGeneratedCard(card);
      setActiveSection('quote');
    } catch (error) {
      console.error('Error generating card:', error);
      // Fallback to local generation
      const card: ShareableCard = {
        id: generateCardId(),
        state: currentLocation.state,
        language,
        keyRights: [
          language === 'en' ? 'Right to remain silent' : 'Derecho a permanecer en silencio',
          language === 'en' ? 'Right to refuse searches' : 'Derecho a rechazar registros',
          language === 'en' ? 'Right to ask if free to leave' : 'Derecho a preguntar si puede irse',
          language === 'en' ? 'Right to record interactions' : 'Derecho a grabar interacciones',
          language === 'en' ? 'Right to an attorney' : 'Derecho a un abogado'
        ],
        emergencyScript: language === 'en' 
          ? '"I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave?"'
          : '"Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme?"',
        generatedAt: new Date().toISOString()
      };
      
      setGeneratedCard(card);
      setActiveSection('quote');
    }
  };

  const handleCardShare = (card: ShareableCard) => {
    console.log('Sharing card:', card);
  };

  const handleCardDownload = (card: ShareableCard) => {
    // In a real app, this would generate and download a PDF or image
    console.log('Downloading card:', card);
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case 'detection':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                Zara's Rights Cards
              </h1>
              <p className="text-white text-opacity-80 text-lg max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Your Pocket Legal Companion: Know it. Show it. Instantly. Get state-specific legal rights and de-escalation scripts for law enforcement interactions.'
                  : 'Su Compañero Legal de Bolsillo: Conócelo. Muéstralo. Instantáneamente. Obtenga derechos legales específicos del estado y guiones de desescalada para interacciones policiales.'
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={generateShareableCard}
                className="btn-primary text-left p-6 h-auto"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {language === 'en' ? 'Generate Zara Rights Cards' : 'Generar Tarjetas de Derechos Zara'}
                </h3>
                <p className="text-white text-opacity-80">
                  {language === 'en'
                    ? 'Create a personalized rights card for your location'
                    : 'Cree una tarjeta de derechos personalizada para su ubicación'
                  }
                </p>
              </button>
              
              <button
                onClick={() => setActiveSection('rights')}
                className="btn-secondary text-left p-6 h-auto"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {language === 'en' ? 'Record & Alert' : 'Grabar y Alertar'}
                </h3>
                <p className="text-white text-opacity-80">
                  {language === 'en'
                    ? 'Emergency recording and contact notification tools'
                    : 'Herramientas de grabación de emergencia y notificación de contactos'
                  }
                </p>
              </button>
            </div>
          </div>
        );
        
      case 'state':
        return (
          <LocationAwareGuideDisplay
            language={language}
            onLocationChange={handleLocationChange}
          />
        );
        
      case 'rights':
        return (
          <EmergencyTools
            language={language}
            onRecordingStart={handleRecordingStart}
            onRecordingStop={handleRecordingStop}
            onAlertSent={handleAlertSent}
          />
        );
        
      case 'quote':
        return generatedCard ? (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                {language === 'en' ? 'Your Rights Card' : 'Su Tarjeta de Derechos'}
              </h2>
              <p className="text-white text-opacity-70">
                {language === 'en'
                  ? 'Share this card with friends and family to spread awareness'
                  : 'Comparta esta tarjeta con amigos y familiares para crear conciencia'
                }
              </p>
            </div>
            <ShareableCardPreview
              card={generatedCard}
              variant="editable"
              onShare={handleCardShare}
              onDownload={handleCardDownload}
            />
          </div>
        ) : (
          <div className="text-center">
            <p className="text-white text-opacity-70 mb-4">
              {language === 'en'
                ? 'No card generated yet. Go to Detection to create one.'
                : 'Aún no se ha generado ninguna tarjeta. Vaya a Detección para crear una.'
              }
            </p>
            <button
              onClick={() => setActiveSection('detection')}
              className="btn-primary"
            >
              {language === 'en' ? 'Generate Card' : 'Generar Tarjeta'}
            </button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        <Header
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
        
        <div className="flex gap-6">
          <Sidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            currentState={currentLocation?.state || 'Detecting...'}
          />
          
          <main className="flex-1">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </div>
  );
}
