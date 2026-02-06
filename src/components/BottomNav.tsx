import { Radar, Heart, BarChart3, User } from 'lucide-react';
import { TabType } from '@/types';
import { cn } from '@/utils/cn';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  favoritesCount: number;
}

export function BottomNav({ activeTab, onTabChange, favoritesCount }: BottomNavProps) {
  const tabs = [
    { id: 'feed' as TabType, label: 'Заказы', icon: Radar },
    { id: 'favorites' as TabType, label: 'Избранное', icon: Heart, badge: favoritesCount },
    { id: 'analytics' as TabType, label: 'Аналитика', icon: BarChart3 },
    { id: 'profile' as TabType, label: 'Профиль', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      {/* Gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      
      {/* Nav bar */}
      <nav className="relative mx-4 mb-4 p-2 rounded-2xl bg-gray-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                activeTab === tab.id
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300"
              )}
            >
              {/* Active indicator */}
              {activeTab === tab.id && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600/20 to-purple-600/20 border border-violet-500/30" />
              )}
              
              <div className="relative">
                <tab.icon className={cn(
                  "w-6 h-6 transition-transform",
                  activeTab === tab.id && "scale-110"
                )} />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <div className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {tab.badge}
                  </div>
                )}
              </div>
              <span className="relative text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
