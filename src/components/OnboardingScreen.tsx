import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Brain, Bell, ChevronRight, Check } from 'lucide-react';
import { categories } from '@/data/mockData';
import { cn } from '@/utils/cn';

interface OnboardingScreenProps {
  onComplete: (selectedCategories: string[]) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const steps = [
    {
      icon: Sparkles,
      title: 'Добро пожаловать в\nFreelance Radar',
      description: 'Находите жирные заказы раньше конкурентов и зарабатывайте больше',
      color: 'from-violet-600 to-purple-600',
    },
    {
      icon: Zap,
      title: 'Молниеносный\nмониторинг',
      description: 'Мы сканируем 10+ бирж каждые 30 секунд и отправляем уведомления быстрее, чем сами биржи',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Brain,
      title: 'AI-помощник\nдля откликов',
      description: 'GigaChat анализирует заказ и за секунду генерирует идеальное сопроводительное письмо',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)
        : [...prev, cat]
    );
  };

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      onComplete(selectedCategories);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <AnimatePresence mode="wait">
        {step < steps.length ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col items-center justify-center px-8 py-12"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className={cn(
                "w-24 h-24 rounded-3xl bg-gradient-to-br flex items-center justify-center mb-8 shadow-2xl",
                steps[step].color
              )}
              style={{ 
                boxShadow: step === 0 
                  ? '0 25px 50px -12px rgba(139, 92, 246, 0.5)' 
                  : step === 1 
                    ? '0 25px 50px -12px rgba(6, 182, 212, 0.5)'
                    : '0 25px 50px -12px rgba(34, 197, 94, 0.5)'
              }}
            >
              {(() => {
                const Icon = steps[step].icon;
                return <Icon className="w-12 h-12 text-white" />;
              })()}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-white text-center whitespace-pre-line mb-4"
            >
              {steps[step].title}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-center text-lg max-w-sm"
            >
              {steps[step].description}
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="categories"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex flex-col px-6 py-12"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-white mb-2">
                Выберите категории
              </h1>
              <p className="text-gray-400">
                Мы будем искать заказы только по выбранным направлениям
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                    selectedCategories.includes(cat)
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white"
                      : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
                  )}
                >
                  {selectedCategories.includes(cat) && (
                    <Check className="w-4 h-4 inline mr-1.5" />
                  )}
                  {cat}
                </button>
              ))}
            </div>

            {selectedCategories.length > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-violet-400"
              >
                Выбрано: {selectedCategories.join(', ')}
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom section */}
      <div className="px-6 pb-8 space-y-4">
        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2">
          {[...Array(steps.length + 1)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-2 rounded-full transition-all",
                i === step 
                  ? "w-8 bg-violet-500" 
                  : i < step 
                    ? "w-2 bg-violet-500/50"
                    : "w-2 bg-gray-600"
              )}
            />
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleNext}
          disabled={step === steps.length && selectedCategories.length === 0}
          className={cn(
            "w-full py-4 rounded-2xl font-semibold text-lg transition-all flex items-center justify-center gap-2",
            step === steps.length && selectedCategories.length === 0
              ? "bg-gray-800 text-gray-500"
              : "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500"
          )}
        >
          {step < steps.length ? (
            <>
              Далее
              <ChevronRight className="w-5 h-5" />
            </>
          ) : (
            <>
              <Bell className="w-5 h-5" />
              Начать ловить заказы
            </>
          )}
        </button>

        {step < steps.length && (
          <button
            onClick={() => setStep(steps.length)}
            className="w-full text-center text-gray-500 text-sm hover:text-gray-400 transition-colors"
          >
            Пропустить
          </button>
        )}
      </div>
    </div>
  );
}
