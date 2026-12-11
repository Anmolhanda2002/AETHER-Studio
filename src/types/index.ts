export type MediaType = 'image' | 'video';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:2' | '21:9';

export type GenerationStatus = 'idle' | 'generating' | 'completed' | 'failed';

export interface StylePreset {
  id: string;
  name: string;
  category: 'image' | 'video' | 'both';
  thumbnail: string;
  promptSuffix: string;
  negativePrompt?: string;
  description: string;
}

export interface GeneratedAsset {
  id: string;
  title: string;
  type: MediaType;
  url: string;
  thumbnailUrl: string;
  prompt: string;
  negativePrompt?: string;
  model: string;
  aspectRatio: AspectRatio;
  style: string;
  seed: number;
  cfgScale: number;
  steps: number;
  duration?: number; // for videos (seconds)
  motionStrength?: number; // for video (1-10)
  cameraMotion?: 'Static' | 'Orbit' | 'Pan Right' | 'Pan Left' | 'Zoom In' | 'Zoom Out' | 'Crane Up';
  createdAt: string;
  creator: {
    name: string;
    username: string;
    avatar: string;
    badge?: string;
  };
  likes: number;
  isLiked?: boolean;
  views: number;
  downloads: number;
  isFavorited?: boolean;
  /** True when the live image service was unavailable and a style sample was shown instead. */
  isSample?: boolean;
}

export interface GenerationParams {
  type: MediaType;
  prompt: string;
  negativePrompt?: string;
  model: string;
  aspectRatio: AspectRatio;
  style: string;
  seed?: number;
  cfgScale?: number;
  steps?: number;
  quality?: 'Standard' | 'HD' | 'Ultra 8K';
  duration?: number; // 4s, 8s, 16s
  motionStrength?: number;
  cameraMotion?: string;
  referenceImageUrl?: string;
  fps?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tier: 'Free' | 'Creator' | 'Pro' | 'Enterprise';
  credits: number;
  maxCredits: number;
  apiKey?: string;
  createdAt: string;
}

export interface PricingPlan {
  id: 'free' | 'creator' | 'pro' | 'enterprise';
  name: string;
  badge?: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  creditsPerMonth: number;
  imageGenerations: string;
  videoGenerations: string;
  resolution: string;
  priorityQueue: boolean;
  commercialLicense: boolean;
  apiAccess: boolean;
  features: string[];
  popular?: boolean;
}
