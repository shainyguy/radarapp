import { motion } from 'framer-motion';
import { Crown, Zap, TrendingUp, Clock, Target, Settings, Bell, Shield, CreditCard, ChevronRight, Star, Award } from 'lucide-react';
import { UserProfile } from '@/types';
import { categories, sources } from '@/data/mockData';
import { cn } from '@/utils/cn';

interface ProfilePageProps {
  user: UserProfile;
  selectedCategories: string[];
  onCategoryToggle: (cat: string) => void;
  enabledSources: string[];
  onSourceToggle: (source: string) => void;
  onOpenSubscription?: () => void;
}

export function ProfilePage({ 
  user, 
  selectedCategories, 
  onCategoryToggle,
  enabledSources,
  onSourceToggle,
  onOpenSubscription
}: ProfilePageProps) {
  return (
    <div className="pb-24 space-y-4">
      {/* Profile header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-6"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        
        <div className="relative flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 p-0.5">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-full h-full rounded-2xl object-cover bg-white/10"
              />
            </div>
            {user.isPremium && (
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                <Crown className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">{user.name}</h2>
            <div className="flex items-center gap-2">
              {user.isPremium ? (
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white/90 text-xs font-medium flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  PRO
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white/90 text-xs font-medium">
                  Free
                </span>
              )}
              <span className="text-white/70 text-sm">
                {user.isPremium ? `${user.subscriptionDays} дней подписки` : 'Без ограничений'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative grid grid-cols-4 gap-2 mt-6">
          {[
            { label: 'Найдено', value: user.stats.ordersFound, icon: Zap },
            { label: 'Откликов', value: user.stats.responseSent, icon: Target },
            { label: 'Успех', value: `${user.stats.successRate}%`, icon: TrendingUp },
            { label: 'Скорость', value: user.stats.avgResponseTime, icon: Clock },
          ].map((stat, i) => (
            <div key={i} className="text-center p-2 rounded-xl bg-white/10">
              <stat.icon className="w-4 h-4 text-white/60 mx-auto mb-1" />
              <div className="text-lg font-bold text-white">{stat.value}</div>
              <div className="text-[10px] text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Subscription card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Freelance Radar PRO</h3>
              <p className="text-sm text-amber-200/70">
                {user.isPremium 
                  ? `Осталось ${user.subscriptionDays} дней`
                  : 'Получите доступ ко всем функциям'
                }
              </p>
            </div>
          </div>
          <button 
            onClick={onOpenSubscription}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium text-sm hover:from-amber-400 hover:to-orange-400 transition-all"
          >
            {user.isPremium ? 'Продлить' : 'Купить'}
          </button>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl bg-white/5 border border-white/10 p-4"
      >
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          Мои категории
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onCategoryToggle(cat)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-sm font-medium transition-all",
                selectedCategories.includes(cat)
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Sources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl bg-white/5 border border-white/10 p-4"
      >
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-green-400" />
          Источники ({enabledSources.length} из {sources.length})
        </h3>
        <div className="space-y-2">
          {sources.map(source => (
            <button
              key={source.name}
              onClick={() => onSourceToggle(source.name)}
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-xl transition-all",
                enabledSources.includes(source.name)
                  ? "bg-green-500/10 border border-green-500/30"
                  : "bg-white/5 border border-transparent"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{source.icon}</span>
                <span className={cn(
                  "font-medium",
                  enabledSources.includes(source.name) ? "text-white" : "text-gray-400"
                )}>
                  {source.name}
                </span>
              </div>
              <div className={cn(
                "w-10 h-6 rounded-full p-1 transition-all",
                enabledSources.includes(source.name) ? "bg-green-500" : "bg-gray-600"
              )}>
                <div className={cn(
                  "w-4 h-4 rounded-full bg-white transition-all",
                  enabledSources.includes(source.name) ? "translate-x-4" : "translate-x-0"
                )} />
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Settings menu */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
      >
        {[
          { icon: Bell, label: 'Уведомления', sublabel: 'Push и звуки', action: () => {} },
          { icon: Shield, label: 'Чёрный список', sublabel: '12 заказчиков', action: () => {} },
          { icon: CreditCard, label: 'Оплата', sublabel: 'ЮКасса', action: onOpenSubscription },
          { icon: Settings, label: 'Настройки', sublabel: 'Язык, тема', action: () => {} },
        ].map((item, i) => (
          <button
            key={i}
            onClick={item.action}
            className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-all border-b border-white/5 last:border-b-0"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-white">{item.label}</div>
              <div className="text-xs text-gray-500">{item.sublabel}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </button>
        ))}
      </motion.div>
    </div>
  );
}
