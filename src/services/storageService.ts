import { GeneratedAsset, UserProfile } from '../types';
import { SAMPLE_CREATIONS } from '../data/sampleCreations';

const STORAGE_KEYS = {
  USER: 'aether_user_profile',
  HISTORY: 'aether_generation_history',
  FAVORITES: 'aether_user_favorites',
  THEME: 'aether_ui_theme',
};

const DEFAULT_USER: UserProfile = {
  id: 'usr_anmol_01',
  name: 'Anmol Handa',
  email: 'anmol.handa@aetherstudio.ai',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  tier: 'Pro',
  credits: 500,
  maxCredits: 500,
  apiKey: 'aeth_live_anmol_99481b7a21ef',
  createdAt: '2026-01-01'
};

export const storageService = {
  getUser(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      if (data) {
        const parsed = JSON.parse(data);
        if (parsed.name === 'Alex Rivers') {
          parsed.name = 'Anmol Handa';
          parsed.email = 'anmol.handa@aetherstudio.ai';
          parsed.avatar = DEFAULT_USER.avatar;
          parsed.tier = 'Pro';
          parsed.credits = Math.max(parsed.credits || 0, 500);
          this.saveUser(parsed);
        }
        return parsed;
      }
    } catch {
      // fallback
    }
    this.saveUser(DEFAULT_USER);
    return DEFAULT_USER;
  },

  saveUser(user: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {
      // ignore
    }
  },

  deductCredits(amount: number): boolean {
    const user = this.getUser();
    if (user.credits < amount) {
      return false;
    }
    user.credits -= amount;
    this.saveUser(user);
    return true;
  },

  addCredits(amount: number): UserProfile {
    const user = this.getUser();
    user.credits += amount;
    user.maxCredits = Math.max(user.maxCredits, user.credits);
    this.saveUser(user);
    return user;
  },

  updateUserPlan(tier: UserProfile['tier'], bonusCredits: number): UserProfile {
    const user = this.getUser();
    user.tier = tier;
    user.credits += bonusCredits;
    user.maxCredits = Math.max(user.maxCredits, user.credits);
    this.saveUser(user);
    return user;
  },

  getHistory(): GeneratedAsset[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // fallback
    }
    // Pre-populate with initial curated history
    const initial = SAMPLE_CREATIONS.slice(0, 4);
    this.saveHistory(initial);
    return initial;
  },

  saveHistory(history: GeneratedAsset[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch {
      // ignore
    }
  },

  addToHistory(asset: GeneratedAsset): GeneratedAsset[] {
    const history = this.getHistory();
    const updated = [asset, ...history];
    this.saveHistory(updated);
    return updated;
  },

  deleteFromHistory(id: string): GeneratedAsset[] {
    const history = this.getHistory();
    const updated = history.filter(item => item.id !== id);
    this.saveHistory(updated);
    return updated;
  },

  clearHistory(): void {
    this.saveHistory([]);
  },

  getFavorites(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // fallback
    }
    return ['art-002', 'art-005'];
  },

  toggleFavorite(id: string): boolean {
    const favs = this.getFavorites();
    const isFav = favs.includes(id);
    let updated: string[];
    if (isFav) {
      updated = favs.filter(favId => favId !== id);
    } else {
      updated = [...favs, id];
    }
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return !isFav;
  }
};
