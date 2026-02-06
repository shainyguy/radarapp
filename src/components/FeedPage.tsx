import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, Zap, RefreshCw, Clock } from 'lucide-react';
import { OrderCard } from './OrderCard';
import { Order } from '@/types';
import { cn } from '@/utils/cn';

interface FeedPageProps {
  orders: Order[];
  favorites: string[];
  onFavorite: (id: string) => void;
  selectedCategories: string[];
  isLoading?: boolean;
  lastUpdate?: Date | null;
  onRefresh?: () => void;
}

export function FeedPage({ 
  orders, 
  favorites, 
  onFavorite, 
  selectedCategories,
  isLoading = false,
  lastUpdate,
  onRefresh 
}: FeedPageProps) {
  const [filter, setFilter] = useState<'all' | 'hot' | 'high-budget'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = orders.filter(order => {
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(order.category)) {
      return false;
    }
    // Type filter
    if (filter === 'hot' && !order.isHot) return false;
    if (filter === 'high-budget') {
      const budget = parseInt(order.budget.replace(/\D/g, ''));
      if (budget < 100000) return false;
    }
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        order.title.toLowerCase().includes(query) ||
        order.description.toLowerCase().includes(query) ||
        order.skills.some(s => s.toLowerCase().includes(query))
      );
    }
    return true;
  });

  const formatLastUpdate = (date: Date | null | undefined) => {
    if (!date) return '';
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diff < 60) return 'только что';
    if (diff < 3600) return `${Math.floor(diff / 60)} мин назад`;
    return `${Math.floor(diff / 3600)} ч назад`;
  };

  // Count new orders (less than 5 minutes ago)
  const newOrdersCount = orders.filter(o => {
    const match = o.time.match(/(\d+)\s*мин/);
    return match && parseInt(match[1]) < 5;
  }).length;

  return (
    <div className="pb-24 space-y-4">
      {/* Live indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-500 animate-ping" />
          </div>
          <span className="text-sm text-gray-400">Мониторинг активен</span>
          {lastUpdate && (
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatLastUpdate(lastUpdate)}
            </span>
          )}
        </div>
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
          Обновить
        </button>
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск заказов..."
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 transition-colors"
        />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 shrink-0">
          <Filter className="w-5 h-5" />
        </button>
        {[
          { id: 'all', label: 'Все', icon: null },
          { id: 'hot', label: 'Горячие', icon: '🔥' },
          { id: 'high-budget', label: '100K+', icon: '💰' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as typeof filter)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0",
              filter === f.id
                ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            )}
          >
            {f.icon && <span>{f.icon}</span>}
            {f.label}
          </button>
        ))}
        {selectedCategories.map(cat => (
          <span 
            key={cat}
            className="px-4 py-2.5 rounded-xl bg-purple-500/20 text-purple-300 text-sm font-medium shrink-0"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Orders count */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-400">
          Найдено: <span className="text-white font-medium">{filteredOrders.length}</span> заказов
        </span>
        {newOrdersCount > 0 && (
          <div className="flex items-center gap-1 text-xs text-green-400">
            <Zap className="w-3 h-3" />
            +{newOrdersCount} новых
          </div>
        )}
      </div>

      {/* Loading skeleton */}
      {isLoading && orders.length === 0 && (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-4 animate-pulse">
              <div className="h-4 bg-white/10 rounded w-3/4 mb-3" />
              <div className="h-6 bg-white/10 rounded w-1/3 mb-3" />
              <div className="h-3 bg-white/10 rounded w-full mb-2" />
              <div className="h-3 bg-white/10 rounded w-2/3" />
            </div>
          ))}
        </div>
      )}

      {/* Orders list */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.03 }}
            >
              <OrderCard
                order={order}
                isFavorite={favorites.includes(order.id)}
                onFavorite={onFavorite}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredOrders.length === 0 && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Ничего не найдено</h3>
          <p className="text-gray-400 text-sm">Попробуйте изменить фильтры или поисковый запрос</p>
        </motion.div>
      )}
    </div>
  );
}
