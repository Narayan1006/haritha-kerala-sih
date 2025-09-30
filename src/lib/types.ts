
import type { Timestamp } from "firebase/firestore";

export type LanguageCode = "en" | "ml" | "ta" | "kn" | "tu";

export type LocalizedText = {
  [key in LanguageCode]: string;
};

export interface AppContent {
  appName: string;
  tagline: string;
  nav: {
    profile: string;
    challenges: string;
    learning: string;
    marketplace: string;
  };
  sections: {
    insights: string;
    insightsDescription: string;
    challenges: string;
    events: string;
  };
  form: {
    location: string;
    locationPlaceholder: string;
    season: string;
    seasonPlaceholder: string;
    needs: string;
    needsPlaceholder: string;
    button: string;
    loading: string;
  };
  footer: {
    contact: string;
    quickLinks: string;
  };
}

export interface Challenge {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  startDate?: Timestamp;
  endDate?: Timestamp;
  reward: LocalizedText;
}

export interface UserChallenge {
  status: 'in-progress' | 'completed';
  progress: number;
  joinedAt: Timestamp;
  completedAt?: Timestamp;
}


export interface Event {
  id: number;
  title: LocalizedText;
  date: LocalizedText;
  location: LocalizedText;
  image: string;
}

export type AllContent = {
  [key in LanguageCode]: AppContent;
};

export interface HeaderTag {
    id: string;
    text: string;
    color: string;
    visible: boolean;
}

// Marketplace Types
export interface Product {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // in eco-coins
  stock: number;
  image: string; // Corresponds to an ID in placeholder-images.json
  rating: number;
  reviewCount: number;
}

export interface UserWallet {
    ecoCoins: number;
}

export interface UserPurchase {
    productId: string;
    productName: string; // Store a snapshot of the name
    cost: number;
    purchasedAt: Timestamp;
}
