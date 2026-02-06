import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { OrderCard } from './OrderCard';
import { Order } from '@/types';

interface FavoritesPageProps {
  orders: Order[];
  favorites: string[];
  onFavorite: (id: string) => void;
  onClearAll: () => void;
}

export function FavoritesPage({ orders, favorites, onFavorite, onClearAll }: FavoritesPageProps) {
  const favoriteOrders = orders.filter(o => favorites.includes(o.id));

  return (
    <div className="pb-24 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Избранное</h2>
          <p className="text-sm text-gray-400">{favoriteOrders.length} заказов сохранено</p>
        </div>
        {favoriteOrders.length > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Очистить
          </button>
        )}
      </div>

      {/* Favorites list */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {favoriteOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.05 }}
            >
              <OrderCard
                order={order}
                isFavorite={true}
                onFavorite={onFavorite}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {favoriteOrders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-pink-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Пока пусто</h3>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            Добавляйте интересные заказы в избранное, чтобы не потерять их
          </p>
        </motion.div>
      )}
    </div>
  );
}
