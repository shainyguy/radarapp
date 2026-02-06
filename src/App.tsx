import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { FeedPage } from '@/components/FeedPage';
import { FavoritesPage } from '@/components/FavoritesPage';
import { AnalyticsPage } from '@/components/AnalyticsPage';
import { ProfilePage } from '@/components/ProfilePage';
import { SubscriptionModal } from '@/components/SubscriptionModal';
import { OnboardingScreen } from '@/components/OnboardingScreen';
import { mockUser, sources } from '@/data/mockData';
import { fetchAllOrders } from '@/services/parser';
import { checkPaymentStatus, PaymentPlan } from '@/services/payment';
import { Order, TabType } from '@/types';

export function App() {
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [enabledSources, setEnabledSources] = useState<string[]>(
    sources.filter(s => s.enabled).map(s => s.name)
  );
  const [showSubscription, setShowSubscription] = useState(false);
  const [showNewOrderNotification, setShowNewOrderNotification] = useState(false);
  const [newOrderData, setNewOrderData] = useState<Order | null>(null);
  
  // Real orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  // User state
  const [user, setUser] = useState(mockUser);

  // Check payment status on load
  useEffect(() => {
    const paymentResult = checkPaymentStatus();
    if (paymentResult.success) {
      setUser(prev => ({
        ...prev,
        isPremium: true,
        subscriptionDays: paymentResult.plan === 'yearly' ? 365 : paymentResult.plan === 'quarterly' ? 90 : 30,
      }));
    }
  }, []);

  // Load orders from real sources
  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedOrders = await fetchAllOrders();
      
      // Check for new orders
      if (orders.length > 0 && fetchedOrders.length > orders.length) {
        const newOrder = fetchedOrders.find(
          o => !orders.some(existing => existing.id === o.id)
        );
        if (newOrder) {
          setNewOrderData(newOrder);
          setShowNewOrderNotification(true);
          setTimeout(() => setShowNewOrderNotification(false), 5000);
        }
      }
      
      setOrders(fetchedOrders);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to load orders:', error);
    }
    setIsLoading(false);
  }, [orders.length]);

  // Initial load and periodic refresh
  useEffect(() => {
    if (!isOnboarding) {
      loadOrders();
      
      // Refresh every 60 seconds
      const interval = setInterval(loadOrders, 60000);
      return () => clearInterval(interval);
    }
  }, [isOnboarding, loadOrders]);

  const handleOnboardingComplete = (categories: string[]) => {
    setSelectedCategories(categories);
    setIsOnboarding(false);
  };

  const handleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(f => f !== id)
        : [...prev, id]
    );
  };

  const handleClearFavorites = () => {
    setFavorites([]);
  };

  const handleCategoryToggle = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)
        : [...prev, cat]
    );
  };

  const handleSourceToggle = (source: string) => {
    setEnabledSources(prev =>
      prev.includes(source)
        ? prev.filter(s => s !== source)
        : [...prev, source]
    );
  };

  const handlePaymentSuccess = (plan: PaymentPlan) => {
    setUser(prev => ({
      ...prev,
      isPremium: true,
      subscriptionDays: plan.months * 30,
    }));
  };

  const handleRefresh = async () => {
    await loadOrders();
  };

  if (isOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  // Filter orders by selected sources
  const filteredOrders = orders.filter(order => 
    enabledSources.includes(order.source)
  );

  return (
    <div className="min-h-screen bg-black text-white font-['Inter',sans-serif]">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-violet-950/30 via-black to-purple-950/20 pointer-events-none" />
      
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* New order notification */}
      <AnimatePresence>
        {showNewOrderNotification && newOrderData && (
          <motion.div
            initial={{ opacity: 0, y: -100, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -100, x: '-50%' }}
            className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm"
          >
            <div className="bg-gradient-to-r from-green-500/90 to-emerald-500/90 backdrop-blur-xl rounded-2xl p-4 shadow-2xl shadow-green-500/30 border border-green-400/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                  🔥
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white text-sm">Новый заказ!</div>
                  <div className="text-green-100 text-xs truncate">
                    {newOrderData.title} — {newOrderData.budget}
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setShowNewOrderNotification(false);
                    setActiveTab('feed');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/20 text-white text-xs font-medium hover:bg-white/30 transition-colors"
                >
                  Открыть
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading indicator */}
      {isLoading && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-violet-500/20 backdrop-blur-xl rounded-full px-4 py-2 flex items-center gap-2 text-xs text-violet-300 border border-violet-500/30">
            <div className="w-3 h-3 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
            Обновление...
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10">
        <Header 
          user={user} 
          onOpenSubscription={() => setShowSubscription(true)} 
        />

        <main className="px-4 py-4">
          <AnimatePresence mode="wait">
            {activeTab === 'feed' && (
              <motion.div
                key="feed"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <FeedPage
                  orders={filteredOrders}
                  favorites={favorites}
                  onFavorite={handleFavorite}
                  selectedCategories={selectedCategories}
                  isLoading={isLoading}
                  lastUpdate={lastUpdate}
                  onRefresh={handleRefresh}
                />
              </motion.div>
            )}

            {activeTab === 'favorites' && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <FavoritesPage
                  orders={orders}
                  favorites={favorites}
                  onFavorite={handleFavorite}
                  onClearAll={handleClearFavorites}
                />
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <AnalyticsPage orders={orders} />
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <ProfilePage
                  user={user}
                  selectedCategories={selectedCategories}
                  onCategoryToggle={handleCategoryToggle}
                  enabledSources={enabledSources}
                  onSourceToggle={handleSourceToggle}
                  onOpenSubscription={() => setShowSubscription(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          favoritesCount={favorites.length}
        />
      </div>

      {/* Subscription modal */}
      <SubscriptionModal
        isOpen={showSubscription}
        onClose={() => setShowSubscription(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
