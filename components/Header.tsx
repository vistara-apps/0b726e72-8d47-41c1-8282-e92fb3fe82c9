'use client';

import { useState } from 'react';
import { Globe, Settings2, User } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';

interface HeaderProps {
  currentLanguage: 'en' | 'es';
  onLanguageChange: (lang: 'en' | 'es') => void;
}

export function Header({ currentLanguage, onLanguageChange }: HeaderProps) {
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  return (
    <header className="flex items-center justify-between p-4 glass-card mb-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">Z</span>
        </div>
        <h1 className="text-xl font-bold text-white">Zara's Rights Cards</h1>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="btn-secondary flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            {currentLanguage === 'en' ? 'EN' : 'ES'}
          </button>
          
          {showLanguageMenu && (
            <div className="absolute right-0 top-full mt-2 glass-card p-2 min-w-[120px] z-50">
              <button
                onClick={() => {
                  onLanguageChange('en');
                  setShowLanguageMenu(false);
                }}
                className={`w-full text-left px-3 py-2 rounded hover:bg-white hover:bg-opacity-10 transition-colors duration-200 ${
                  currentLanguage === 'en' ? 'bg-white bg-opacity-20' : ''
                }`}
              >
                English
              </button>
              <button
                onClick={() => {
                  onLanguageChange('es');
                  setShowLanguageMenu(false);
                }}
                className={`w-full text-left px-3 py-2 rounded hover:bg-white hover:bg-opacity-10 transition-colors duration-200 ${
                  currentLanguage === 'es' ? 'bg-white bg-opacity-20' : ''
                }`}
              >
                Español
              </button>
            </div>
          )}
        </div>
        
        <Wallet>
          <ConnectWallet>
            <Name />
          </ConnectWallet>
        </Wallet>
      </div>
    </header>
  );
}
