'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ShareableCard } from '@/lib/types';
import { ShareableCardPreview } from '@/components/ShareableCardPreview';
import { Header } from '@/components/Header';
import { apiService } from '@/lib/services/api';

export default function SharedCardPage() {
  const params = useParams();
  const cardId = params.id as string;
  const [card, setCard] = useState<ShareableCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCard = async () => {
      if (!cardId) return;
      
      try {
        setLoading(true);
        const cardData = await apiService.getCard(cardId);
        setCard(cardData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load card');
      } finally {
        setLoading(false);
      }
    };

    loadCard();
  }, [cardId]);

  if (loading) {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">
          <Header currentLanguage="en" onLanguageChange={() => {}} />
          <div className="glass-card p-8 text-center mt-8">
            <div className="animate-spin w-8 h-8 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-white">Loading shared card...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">
          <Header currentLanguage="en" onLanguageChange={() => {}} />
          <div className="glass-card p-8 text-center mt-8">
            <h1 className="text-2xl font-bold text-white mb-4">Card Not Found</h1>
            <p className="text-white text-opacity-70 mb-6">
              {error || 'The shared card you\'re looking for doesn\'t exist or has been removed.'}
            </p>
            <a
              href="/"
              className="btn-primary inline-block"
            >
              Create Your Own Card
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <Header 
          currentLanguage={card.language} 
          onLanguageChange={() => {}} 
        />
        
        <div className="mt-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {card.language === 'en' ? 'Shared Rights Card' : 'Tarjeta de Derechos Compartida'}
            </h1>
            <p className="text-white text-opacity-70">
              {card.language === 'en' 
                ? `Know your rights in ${card.state}` 
                : `Conozca sus derechos en ${card.state}`
              }
            </p>
          </div>
          
          <ShareableCardPreview
            card={card}
            variant="static"
          />
          
          <div className="text-center mt-8">
            <a
              href="/"
              className="btn-primary"
            >
              {card.language === 'en' ? 'Create Your Own Card' : 'Crear Su Propia Tarjeta'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
