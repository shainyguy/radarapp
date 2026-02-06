import { Order } from '@/types';

// AI генерация откликов (GigaChat / OpenAI совместимый интерфейс)
// В реальном приложении API ключ должен храниться на бэкенде

interface AIResponse {
  text: string;
  tokens: number;
}

// Шаблоны для генерации откликов
const RESPONSE_TEMPLATES = {
  professional: `Здравствуйте!

Меня заинтересовал ваш проект «{title}».

{experience_block}

Что я предлагаю:
• Детальное обсуждение ТЗ перед началом работы
• Регулярные отчёты о прогрессе
• Бесплатные правки в рамках ТЗ
• Поддержка после сдачи проекта

{skills_block}

Готов обсудить детали и ответить на ваши вопросы.

С уважением`,

  friendly: `Привет!

Увидел ваш проект «{title}» и понял — это точно моё! 🎯

{experience_block}

Почему стоит выбрать меня:
✅ Работаю качественно и в срок
✅ Всегда на связи
✅ Даю гарантию на работу

{skills_block}

Давайте созвонимся и обсудим детали?`,

  expert: `Добрый день!

Проанализировав ваш проект «{title}», могу предложить оптимальное решение.

{experience_block}

Моя методология работы:
1. Анализ требований и декомпозиция задачи
2. Согласование архитектуры/концепции
3. Итеративная разработка с демонстрацией прогресса
4. Тестирование и документация
5. Деплой и поддержка

{skills_block}

Готов детально обсудить проект и предоставить оценку сроков.`,
};

// Генерация блока опыта
function generateExperienceBlock(order: Order): string {
  const category = order.category.toLowerCase();
  
  if (category.includes('python') || category.includes('бот')) {
    return `Имею 5+ лет опыта Python-разработки. Реализовал более 80 проектов, включая:
• Telegram/Discord боты для бизнеса
• Парсеры и системы автоматизации
• Backend на Django/FastAPI
• Интеграции с CRM и платёжными системами`;
  }
  
  if (category.includes('дизайн') || category.includes('design')) {
    return `Работаю в сфере UI/UX дизайна более 6 лет. В портфолио:
• 150+ лендингов и корпоративных сайтов
• 40+ мобильных приложений
• Дизайн-системы для крупных проектов
• Работа с международными клиентами`;
  }
  
  if (category.includes('javascript') || category.includes('react') || category.includes('frontend')) {
    return `Frontend-разработчик с опытом 5+ лет. Мои компетенции:
• React, Vue, Next.js, TypeScript
• Сложные SPA и PWA приложения
• Оптимизация производительности
• Интеграция с любыми API`;
  }
  
  return `Имею значительный опыт в данной сфере и успешно реализовал десятки похожих проектов. Работаю качественно, соблюдаю сроки, всегда на связи.`;
}

// Генерация блока навыков
function generateSkillsBlock(order: Order): string {
  if (order.skills.length === 0) return '';
  
  return `Технологии, которые использую: ${order.skills.join(', ')}.`;
}

// Основная функция генерации отклика
export async function generateResponse(
  order: Order,
  style: 'professional' | 'friendly' | 'expert' = 'professional'
): Promise<AIResponse> {
  // Имитация задержки API
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
  
  const template = RESPONSE_TEMPLATES[style];
  const experienceBlock = generateExperienceBlock(order);
  const skillsBlock = generateSkillsBlock(order);
  
  let response = template
    .replace('{title}', order.title)
    .replace('{experience_block}', experienceBlock)
    .replace('{skills_block}', skillsBlock);
  
  // Удаляем пустые строки
  response = response.replace(/\n{3,}/g, '\n\n').trim();
  
  return {
    text: response,
    tokens: Math.floor(response.length / 4),
  };
}

// Генерация нескольких вариантов
export async function generateMultipleResponses(
  order: Order
): Promise<{ style: string; response: AIResponse }[]> {
  const styles: Array<'professional' | 'friendly' | 'expert'> = ['professional', 'friendly', 'expert'];
  const results = [];
  
  for (const style of styles) {
    const response = await generateResponse(order, style);
    results.push({ style, response });
  }
  
  return results;
}

// Анализ заказа (оценка сложности, рисков)
export function analyzeOrder(order: Order): {
  complexity: 'low' | 'medium' | 'high';
  estimatedHours: string;
  risks: string[];
  tips: string[];
} {
  const budgetNum = parseInt(order.budget.replace(/\D/g, '')) || 0;
  const skillsCount = order.skills.length;
  
  let complexity: 'low' | 'medium' | 'high' = 'medium';
  let estimatedHours = '20-40';
  const risks: string[] = [];
  const tips: string[] = [];
  
  // Определение сложности
  if (budgetNum > 100000 || skillsCount > 4) {
    complexity = 'high';
    estimatedHours = '60-120';
  } else if (budgetNum < 20000 && skillsCount <= 2) {
    complexity = 'low';
    estimatedHours = '5-15';
  }
  
  // Риски
  if (order.clientOrders && order.clientOrders < 3) {
    risks.push('Новый заказчик — уточните детали оплаты');
  }
  if (order.description.length < 50) {
    risks.push('Краткое описание — возможны скрытые требования');
  }
  if (budgetNum > 0 && budgetNum < 5000) {
    risks.push('Низкий бюджет — оцените трудозатраты');
  }
  
  // Советы
  if (order.isHot) {
    tips.push('🔥 Горячий заказ! Откликнитесь как можно скорее');
  }
  if (order.clientRating && order.clientRating >= 4.8) {
    tips.push('⭐ Отличный заказчик с высоким рейтингом');
  }
  tips.push('💡 Приложите примеры похожих работ к отклику');
  
  return { complexity, estimatedHours, risks, tips };
}

// Для реальной интеграции с GigaChat:
/*
const GIGACHAT_API_URL = 'https://gigachat.devices.sberbank.ru/api/v1';

async function callGigaChat(prompt: string): Promise<string> {
  const response = await fetch(`${GIGACHAT_API_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GIGACHAT_TOKEN}`,
    },
    body: JSON.stringify({
      model: 'GigaChat',
      messages: [
        {
          role: 'system',
          content: 'Ты — опытный фрилансер. Пиши профессиональные, но дружелюбные отклики на заказы.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
*/
