'use client';

import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  variant: 'record' | 'alert' | 'share' | 'language';
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  isActive?: boolean;
  children?: ReactNode;
}

export function IconButton({ 
  variant, 
  icon: Icon, 
  label, 
  onClick, 
  disabled = false,
  isActive = false,
  children 
}: IconButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'record':
        return isActive 
          ? 'bg-red-500 text-white shadow-lg' 
          : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30';
      case 'alert':
        return 'btn-emergency';
      case 'share':
        return 'btn-primary';
      case 'language':
        return 'btn-secondary';
      default:
        return 'btn-secondary';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center gap-3 px-6 py-4 rounded-lg font-medium 
        transition-all duration-200 shadow-lg hover:shadow-xl
        disabled:opacity-50 disabled:cursor-not-allowed
        ${getVariantStyles()}
      `}
    >
      <Icon className="w-5 h-5" />
      <div className="flex flex-col items-start">
        <span className="font-semibold">{label}</span>
        {children && (
          <span className="text-sm opacity-80">{children}</span>
        )}
      </div>
    </button>
  );
}
