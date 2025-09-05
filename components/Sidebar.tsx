'use client';

import { MapPin, FileText, CreditCard, MessageSquare, Settings2 } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  currentState: string;
}

export function Sidebar({ activeSection, onSectionChange, currentState }: SidebarProps) {
  const menuItems = [
    { id: 'detection', label: 'Detection', icon: MapPin },
    { id: 'state', label: 'State', icon: FileText },
    { id: 'rights', label: 'Rights Cards', icon: CreditCard },
    { id: 'quote', label: 'Quote', icon: MessageSquare },
  ];

  return (
    <aside className="w-80 glass-card p-6 h-fit">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`sidebar-item w-full ${
                activeSection === item.id ? 'active' : ''
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="mt-8 pt-6 border-t border-white border-opacity-20">
        <div className="text-sm text-white text-opacity-70 mb-2">Current Location</div>
        <div className="flex items-center gap-2 text-white">
          <MapPin className="w-4 h-4" />
          <span className="font-medium">{currentState}</span>
        </div>
      </div>
      
      <div className="mt-6">
        <button className="sidebar-item w-full">
          <Settings2 className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
