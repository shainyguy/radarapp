import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Crown, Zap, Brain, Shield, Clock, Sparkles, CreditCard, Loader2 } from 'lucide-react';
import { PAYMENT_PLANS, PaymentPlan, simulateSuccessfulPayment } from '@/services/payment';
import { cn } from '@/utils/cn';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess?: (plan: PaymentPlan) => void;
}

export function SubscriptionModal({ isOpen, onClose, onPaymentSuccess }: SubscriptionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan>(PAYMENT_PLANS[1]); // По умолчанию 3 месяца
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const features = [
    { icon: Zap, text: 'Мониторинг 10+ бирж в реальном времени' },
    { icon: Brain, text: 'AI-генерация откликов (GigaChat)' },
    { icon: Clock, text: 'Мгновенные уведомления (быстрее бирж)' },
    { icon: Shield, text: 'Анализ репутации заказчика' },
    { icon: Sparkles, text: 'Аналитика рынка и AI-инсайты' },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      const success = await simulateSuccessfulPayment(selectedPlan);
      
      if (success) {
        setPaymentSuccess(true);
        onPaymentSuccess?.(selectedPlan);
        
        // Закрываем модалку через 2 секунды после успешной оплаты
        setTimeout(() => {
          setPaymentSuccess(false);
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error('Payment error:', error);
    }
    
    setIsProcessing(false);
  };

  const getMonthlyPrice = (plan: PaymentPlan) => {
    return Math.round(plan.price / plan.months);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-x-4 bottom-4 max-h-[90vh] overflow-y-auto z-50 rounded-3xl bg-gradient-to-b from-gray-900 to-black border border-white/10"
          >
            {/* Payment success overlay */}
            <AnimatePresence>
              {paymentSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-3xl"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4"
                  >
                    <Check className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Оплата прошла успешно!</h3>
                  <p className="text-gray-400">Добро пожаловать в PRO 🎉</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="p-6">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Freelance Radar PRO
                </h2>
                <p className="text-gray-400 text-sm">
                  Получайте заказы первым и зарабатывайте больше
                </p>
              </div>

              {/* Trial banner */}
              <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/30 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Первые 24 часа бесплатно!</div>
                    <div className="text-sm text-green-300/70">Отмена в любой момент</div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                      <feature.icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <span className="text-sm text-gray-300">{feature.text}</span>
                    <Check className="w-5 h-5 text-green-400 ml-auto shrink-0" />
                  </div>
                ))}
              </div>

              {/* Plans */}
              <div className="space-y-3 mb-6">
                {PAYMENT_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={cn(
                      "w-full p-4 rounded-2xl border-2 transition-all",
                      selectedPlan.id === plan.id
                        ? 'border-violet-500 bg-violet-500/10'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                          selectedPlan.id === plan.id ? 'border-violet-500 bg-violet-500' : 'border-gray-500'
                        )}>
                          {selectedPlan.id === plan.id && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white">{plan.name}</span>
                            {plan.discount && (
                              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                                {plan.discount}
                              </span>
                            )}
                            {plan.popular && (
                              <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-xs font-medium">
                                Популярный
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            {plan.months > 1 && `Всего ${plan.price.toLocaleString()} ₽`}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-white">
                          {getMonthlyPrice(plan).toLocaleString()} ₽
                        </span>
                        <span className="text-gray-400 text-sm">{plan.period}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* CTA */}
              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-lg transition-all shadow-lg shadow-violet-500/30 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Переход к оплате...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Оплатить {selectedPlan.price.toLocaleString()} ₽
                  </>
                )}
              </button>

              {/* Footer */}
              <div className="mt-4 space-y-2">
                <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                  <Shield className="w-4 h-4" />
                  Безопасная оплата через ЮКасса
                </p>
                <p className="text-center text-xs text-gray-600">
                  После оплаты подписка активируется автоматически. 
                  Отменить можно в любой момент в настройках профиля.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
