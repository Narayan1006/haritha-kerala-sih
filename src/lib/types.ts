
import type { Timestamp } from "firebase/firestore";

export type LanguageCode = "en" | "ml" | "ta" | "kn" | "tu" | "hi";

export type LocalizedText = {
  [key in LanguageCode]?: string;
};

export interface AppContent {
  appName: string;
  tagline: string;
  nav: {
    profile: string;
    challenges: string;
    learning: string;
    marketplace: string;
    forum: string;
    dashboard: string;
    alerts: string;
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
  dashboard: {
    tagline: string;
    score: {
        title: string;
        rankIntro: string;
        rankOutro: string;
    },
    leaderboard: {
        title: string;
    },
    farm: {
        title: string;
        description: string;
    },
    analytics: {
        title: string;
        subtitle: string;
    },
    notifications: {
        title: string;
    },
    offline: {
        title: string;
        description: string;
        offlineMode: {
            title: string;
            p1: string;
        },
        sms: {
            title: string;
            p1: string;
        },
    },
  },
  chat: {
    title: string;
    placeholder: string;
    greeting: string;
    faqReply: string;
    expertFallback: string;
  }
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
  [key in LanguageCode]?: AppContent;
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

// Forum Types
export interface ForumTopic {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
    postCount: number;
    icon: string; // Icon name from lucide-react
}

export interface ForumPost {
    id: string;
    topicId: string;
    authorId: string;
    authorName: string; // Denormalized for easy display
    authorAvatar?: string; // URL
    title: string;
    content: string;
    createdAt: Timestamp;
    replyCount: number;
    isVerified: boolean;
}

export interface ForumComment {
    id: string;
    postId: string;
    authorId: string;
    authorName: string;
    authorAvatar?: string;
    content: string;
    createdAt: Timestamp;
    isSolution: boolean;
}

export interface UserCommunityStats {
    posts: number;
    solutions: number;
    points: number;
}

// Farming Insights
export interface SmartTip {
    id: number;
    icon: string;
    title: LocalizedText;
    description: LocalizedText;
    link: string;
}

// Chat Types
export interface ChatMessage {
    id: number;
    sender: 'user' | 'bot';
    text: string;
    isVerified?: boolean;
}

// Alerts Types
export type AlertType = 'subsidy' | 'training' | 'weather' | 'disaster';

export interface Alert {
    id: string;
    type: AlertType;
    title: LocalizedText;
    description: LocalizedText;
    issuedAt: Timestamp;
    url?: string;
}

export interface UserSubscriptions {
    [key: string]: boolean; // e.g. { subsidy: true, weather: false }
}

// User Profile
export interface UserProfile {
  name: string;
  email: string;
  location: string;
  mainCrops: string;
  farmSize: string;
  sustainabilityScore: number;
  role?: 'admin';
}

    