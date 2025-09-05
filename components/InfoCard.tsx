'use client';

import { ReactNode } from 'react';
import { AlertTriangle, Info, Shield } from 'lucide-react';

interface InfoCardProps {
  variant: 'guide' | 'script' | 'warning';
  title: string;
  children: ReactNode;
  className?: string;
}

export function InfoCard({ variant, title, children, className = '' }: InfoCardProps) {
  const getIcon = () => {
    switch (variant) {
      case 'guide':
        return <Info className="w-5 h-5" />;
      case 'script':
        return <Shield className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'guide':
        return 'border-blue-400 bg-blue-500 bg-opacity-10';
      case 'script':
        return 'border-green-400 bg-green-500 bg-opacity-10';
      case 'warning':
        return 'border-red-400 bg-red-500 bg-opacity-10';
      default:
        return 'border-white border-opacity-20';
    }
  };

  return (
    <div className={`glass-card p-6 ${getVariantStyles()} ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        {getIcon()}
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="text-white text-opacity-90">
        {children}
      </div>
    </div>
  );
}
