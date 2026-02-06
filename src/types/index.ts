export interface Order {
  id: string;
  title: string;
  description: string;
  budget: string;
  source: string;
  sourceIcon: string;
  sourceUrl?: string;
  category: string;
  time: string;
  isHot: boolean;
  clientRating?: number;
  clientOrders?: number;
  deadline?: string;
  skills: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  isPremium: boolean;
  subscriptionDays: number;
  categories: string[];
  stats: {
    ordersFound: number;
    responseSent: number;
    successRate: number;
    avgResponseTime: string;
  };
  balance: number;
}

export type TabType = 'feed' | 'favorites' | 'analytics' | 'profile';
