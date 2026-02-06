import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, Star, Heart, ChevronDown, ChevronUp, Zap, ExternalLink, Copy, Check, AlertTriangle, Lightbulb, RefreshCw } from 'lucide-react';
import { Order } from '@/types';
import { cn } from '@/utils/cn';
import { generateResponse, analyzeOrder } from '@/services/ai';

interface OrderCardProps {
  order: Order;
  onFavorite: (id: string) => void;
  isFavorite: boolean;
}

export function OrderCard({ order, onFavorite, isFavorite }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [responseStyle, setResponseStyle] = useState<'professional' | 'friendly' | 'expert'>('professional');
  const [showAnalysis, setShowAnalysis] = useState(false);

  const analysis = analyzeOrder(order);

  const handleGenerateResponse = async () => {
    setGenerating(true);
    setShowResponse(true);
    
    try {
      const result = await generateResponse(order, responseStyle);
      setGeneratedText(result.text);
    } catch (error) {
      setGeneratedText('Ошибка генерации. Попробуйте ещё раз.');
    }
    
    setGenerating(false);
  };

  const regenerateWithStyle = async (style: 'professional' | 'friendly' | 'expert') => {
    setResponseStyle(style);
    setGenerating(true);
    
    try {
      const result = await generateResponse(order, style);
      setGeneratedText(result.text);
    } catch (error) {
      setGeneratedText('Ошибка генерации. Попробуйте ещё раз.');
    }
    
    setGenerating(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openOrder = () => {
    if (order.sourceUrl) {
      window.open(order.sourceUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border transition-all duration-300",
        order.isHot 
          ? "border-orange-500/30 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5" 
          : "border-white/10 bg-white/5",
        "backdrop-blur-xl"
      )}
    >
      {/* Hot badge */}
      {order.isHot && (
        <div className="absolute top-0 right-0">
          <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 rounded-bl-xl text-xs font-semibold text-white">
            <Zap className="w-3 h-3" />
            HOT
          </div>
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{order.sourceIcon}</span>
              <span className="text-xs text-gray-400">{order.source}</span>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {order.time}
              </span>
            </div>
            <h3 className="font-semibold text-white leading-tight line-clamp-2">
              {order.title}
            </h3>
          </div>
          <button
            onClick={() => onFavorite(order.id)}
            className={cn(
              "p-2 rounded-xl transition-all",
              isFavorite 
                ? "bg-pink-500/20 text-pink-400" 
                : "bg-white/5 text-gray-400 hover:text-pink-400"
            )}
          >
            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
          </button>
        </div>

        {/* Budget */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {order.budget}
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-medium">
              {order.category}
            </span>
            {/* Complexity badge */}
            <span className={cn(
              "px-2 py-0.5 rounded-lg text-xs font-medium",
              analysis.complexity === 'low' && "bg-green-500/20 text-green-300",
              analysis.complexity === 'medium' && "bg-yellow-500/20 text-yellow-300",
              analysis.complexity === 'high' && "bg-red-500/20 text-red-300",
            )}>
              {analysis.complexity === 'low' && '🟢 Просто'}
              {analysis.complexity === 'medium' && '🟡 Средне'}
              {analysis.complexity === 'high' && '🔴 Сложно'}
            </span>
          </div>
        </div>

        {/* Client info */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            {order.clientRating && (
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                {order.clientRating.toFixed(1)}
              </span>
            )}
            {order.clientOrders && (
              <span>{order.clientOrders} заказов</span>
            )}
          </div>
          {order.deadline && (
            <span className="text-xs text-gray-400">
              Срок: {order.deadline}
            </span>
          )}
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {order.skills.slice(0, expanded ? undefined : 3).map(skill => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded-md bg-white/5 text-gray-300 text-xs"
            >
              {skill}
            </span>
          ))}
          {!expanded && order.skills.length > 3 && (
            <span className="px-2 py-0.5 text-gray-500 text-xs">
              +{order.skills.length - 3}
            </span>
          )}
        </div>

        {/* Expand button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-3"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {expanded ? 'Свернуть' : 'Подробнее'}
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <p className="text-sm text-gray-300 mb-4 leading-relaxed">
                {order.description}
              </p>

              {/* Analysis section */}
              <button
                onClick={() => setShowAnalysis(!showAnalysis)}
                className="flex items-center gap-2 text-xs text-violet-400 hover:text-violet-300 transition-colors mb-3"
              >
                <Lightbulb className="w-4 h-4" />
                {showAnalysis ? 'Скрыть анализ' : 'Показать AI-анализ'}
              </button>

              <AnimatePresence>
                {showAnalysis && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 p-3 rounded-xl bg-white/5 space-y-2"
                  >
                    <div className="text-xs text-gray-400">
                      ⏱ Оценка времени: <span className="text-white">{analysis.estimatedHours} часов</span>
                    </div>
                    
                    {analysis.risks.length > 0 && (
                      <div className="space-y-1">
                        {analysis.risks.map((risk, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-orange-400">
                            <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
                            {risk}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {analysis.tips.map((tip, i) => (
                      <div key={i} className="text-xs text-green-400">
                        {tip}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleGenerateResponse}
            disabled={generating}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-medium text-sm transition-all disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {generating ? 'Генерирую...' : 'Сгенерировать отклик'}
          </button>
          <button 
            onClick={openOrder}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition-all"
            title="Открыть на бирже"
          >
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>

        {/* Generated response */}
        <AnimatePresence>
          {showResponse && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-violet-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    AI-отклик
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => regenerateWithStyle(responseStyle)}
                      disabled={generating}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      <RefreshCw className={cn("w-3 h-3", generating && "animate-spin")} />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                      {copied ? 'Скопировано!' : 'Копировать'}
                    </button>
                  </div>
                </div>

                {/* Style selector */}
                <div className="flex gap-1 mb-3">
                  {[
                    { id: 'professional' as const, label: '👔 Деловой' },
                    { id: 'friendly' as const, label: '😊 Дружелюбный' },
                    { id: 'expert' as const, label: '🎓 Экспертный' },
                  ].map(style => (
                    <button
                      key={style.id}
                      onClick={() => regenerateWithStyle(style.id)}
                      disabled={generating}
                      className={cn(
                        "px-2 py-1 rounded-lg text-xs transition-all",
                        responseStyle === style.id
                          ? "bg-violet-500/30 text-violet-200"
                          : "bg-white/5 text-gray-400 hover:bg-white/10"
                      )}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>

                {generating ? (
                  <div className="flex items-center gap-2 text-gray-400 text-sm py-4">
                    <div className="w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                    AI анализирует заказ и генерирует отклик...
                  </div>
                ) : (
                  <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
                    {generatedText}
                  </p>
                )}

                {/* Open order button */}
                {!generating && generatedText && (
                  <button
                    onClick={openOrder}
                    className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500/20 text-green-400 font-medium text-sm hover:bg-green-500/30 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Перейти на биржу и откликнуться
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
