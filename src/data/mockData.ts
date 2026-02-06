import { Order, UserProfile } from '@/types';

export const mockOrders: Order[] = [
  {
    id: '1',
    title: 'Разработка Telegram бота для CRM',
    description: 'Нужен бот для автоматизации продаж. Интеграция с AmoCRM, обработка заявок, рассылки. Опыт работы с aiogram обязателен.',
    budget: '80 000 ₽',
    source: 'Habr Freelance',
    sourceIcon: '🟠',
    sourceUrl: 'https://freelance.habr.com/tasks?categories=development_bots',
    category: 'Python',
    time: '2 мин назад',
    isHot: true,
    clientRating: 4.9,
    clientOrders: 23,
    deadline: '14 дней',
    skills: ['Python', 'aiogram', 'AmoCRM API', 'PostgreSQL']
  },
  {
    id: '2',
    title: 'Дизайн лендинга для IT-стартапа',
    description: 'Создать современный дизайн в Figma. 5-7 экранов, адаптив под мобильные. Стиль — минимализм, dark theme.',
    budget: '45 000 ₽',
    source: 'FL.ru',
    sourceIcon: '🔵',
    sourceUrl: 'https://www.fl.ru/projects/',
    category: 'Дизайн',
    time: '5 мин назад',
    isHot: true,
    clientRating: 4.7,
    clientOrders: 12,
    deadline: '7 дней',
    skills: ['Figma', 'UI/UX', 'Web Design']
  },
  {
    id: '3',
    title: 'Парсер данных с 5 маркетплейсов',
    description: 'Написать парсер для сбора цен конкурентов. WB, Ozon, Яндекс.Маркет. Обход защиты, прокси, выгрузка в Excel.',
    budget: '120 000 ₽',
    source: 'Kwork',
    sourceIcon: '🟢',
    sourceUrl: 'https://kwork.ru/projects?c=41',
    category: 'Python',
    time: '8 мин назад',
    isHot: true,
    clientRating: 5.0,
    clientOrders: 45,
    deadline: '21 день',
    skills: ['Python', 'Selenium', 'BeautifulSoup', 'Proxy']
  },
  {
    id: '4',
    title: 'Редизайн мобильного приложения',
    description: 'Обновить дизайн финтех-приложения. iOS + Android. Около 30 экранов. Есть текущий дизайн.',
    budget: '200 000 ₽',
    source: 'HH.ru',
    sourceIcon: '🔴',
    sourceUrl: 'https://hh.ru/search/vacancy?text=дизайнер',
    category: 'Дизайн',
    time: '12 мин назад',
    isHot: false,
    clientRating: 4.8,
    clientOrders: 8,
    deadline: '30 дней',
    skills: ['Figma', 'Mobile Design', 'iOS', 'Android']
  },
  {
    id: '5',
    title: 'Backend для маркетплейса на FastAPI',
    description: 'MVP маркетплейса услуг. Авторизация, каталог, заказы, чат, платежи. Docker, тесты.',
    budget: '350 000 ₽',
    source: 'Telegram',
    sourceIcon: '📱',
    sourceUrl: 'https://t.me/freelance_jobs',
    category: 'Python',
    time: '15 мин назад',
    isHot: false,
    clientRating: 4.6,
    clientOrders: 3,
    deadline: '60 дней',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Redis']
  },
  {
    id: '6',
    title: 'UI Kit для SaaS платформы',
    description: 'Создать библиотеку компонентов. 50+ элементов, темная и светлая тема, документация.',
    budget: '90 000 ₽',
    source: 'Habr Freelance',
    sourceIcon: '🟠',
    sourceUrl: 'https://freelance.habr.com/tasks?categories=design_web',
    category: 'Дизайн',
    time: '20 мин назад',
    isHot: false,
    clientRating: 4.9,
    clientOrders: 17,
    deadline: '14 дней',
    skills: ['Figma', 'Design System', 'Components']
  }
];

export const mockUser: UserProfile = {
  id: '1',
  name: 'Александр',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander',
  isPremium: true,
  subscriptionDays: 24,
  categories: ['Python', 'Дизайн'],
  stats: {
    ordersFound: 847,
    responseSent: 156,
    successRate: 34,
    avgResponseTime: '45 сек'
  },
  balance: 2450
};

export const sources = [
  { name: 'Kwork', icon: '🟢', enabled: true },
  { name: 'FL.ru', icon: '🔵', enabled: true },
  { name: 'Habr Freelance', icon: '🟠', enabled: true },
  { name: 'HH.ru', icon: '🔴', enabled: true },
  { name: 'Telegram', icon: '📱', enabled: true },
  { name: 'Freelancehunt', icon: '🟡', enabled: false },
  { name: 'Weblancer', icon: '🟣', enabled: false },
  { name: 'YouDo', icon: '🔷', enabled: false },
  { name: 'Workzilla', icon: '⬛', enabled: false },
  { name: 'Freelance.ru', icon: '🔶', enabled: false },
];

export const categories = [
  'Python', 'Дизайн', 'JavaScript', 'React', 'Node.js', 
  'PHP', 'WordPress', 'Копирайтинг', 'SMM', 'SEO',
  'Mobile', 'Data Science', 'DevOps', '1C', 'Bitrix'
];
