export type Language = 'en' | 'bn';

export interface OfferPack {
  id: string;
  title: { en: string; bn: string };
  category: 'superdeal' | 'internet' | 'combo' | 'voice' | 'unlimited' | 'roaming';
  data: string;
  dataGb?: number;
  minutes?: number;
  sms?: number;
  validity: string;
  validityDays: number;
  price: number;
  originalPrice?: number;
  badge?: { en: string; bn: string; color?: string };
  ussdCode: string;
  cashback?: number;
  description: { en: string; bn: string };
  features: string[];
  popular?: boolean;
}

export interface SimPlan {
  id: string;
  type: 'prepaid' | 'postpaid' | 'esim';
  title: { en: string; bn: string };
  price: number;
  deliveryFee: number;
  freeBonus: { en: string; bn: string };
  features: string[];
  recommended?: boolean;
}

export interface LifestyleService {
  id: string;
  title: { en: string; bn: string };
  category: 'tickets' | 'streaming' | 'gaming' | 'business';
  provider: string;
  logo: string;
  description: { en: string; bn: string };
  link: string;
  badge?: string;
  offerText: { en: string; bn: string };
}

export interface CareCenter {
  id: string;
  name: string;
  address: string;
  city: string;
  division: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
}

export interface UssdCodeItem {
  code: string;
  purpose: { en: string; bn: string };
  category: 'balance' | 'internet' | 'minutes' | 'emergency' | 'vas';
}

export interface FaqItem {
  id: string;
  question: { en: string; bn: string };
  answer: { en: string; bn: string };
  category: 'recharge' | 'sim' | 'offers' | 'roaming' | 'app';
}

export interface UserAccount {
  phoneNumber: string;
  name: string;
  balance: number;
  dataRemaining: string;
  minutesRemaining: number;
  smsRemaining: number;
  validityDate: string;
  isLoggedIn: boolean;
}
