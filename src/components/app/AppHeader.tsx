import React from 'react';
import { UserProfile } from '../../types';
import { Button } from '../common/Button';
import { 
  Search, 
  Zap, 
  Bell, 
  Sparkles, 
  LogOut, 
  Settings, 
  CreditCard, 
  Home, 
  ArrowLeft 
} from 'lucide-react';

interface AppHeaderProps {
  user: UserProfile;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenBilling: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onReturnToLanding: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  user,
  searchQuery,
  onSearchChange,
  onOpenBilling,
  onOpenSettings,
  onOpenAuth,
  onReturnToLanding
}) => {
  return (
    <header className="h-16 border-b border-white/10 bg-[#07090f]/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile back & search */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          onClick={onReturnToLanding}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white border border-white/10 transition-colors"
          title="Return to Landing Page"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Landing Page</span>
        </button>

        {/* Global Search Input */}
        <div className="relative w-full">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search prompts, creations, seeds..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand transition-colors"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Credits Pill with Top-Up button */}
        <div className="flex items-center bg-black/50 p-1 rounded-xl border border-white/10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium text-brand">
            <Zap className="w-3.5 h-3.5 fill-brand" />
            <span>{user.credits}</span>
            <span className="text-slate-500 text-[10px] hidden sm:inline">credits</span>
          </div>
          <button
            onClick={onOpenBilling}
            className="px-2.5 py-1 rounded-lg bg-brand text-slate-950 font-bold text-[11px] hover:brightness-110 transition-all shadow-sm"
          >
            + Top Up
          </button>
        </div>

        {/* Notifications */}
        <button
          onClick={() => alert("Notification: Aether Diffusion v3.5 is running with ultra-fast latency.")}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors relative"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-brand absolute top-1.5 right-1.5" />
        </button>

        {/* User Profile Pill */}
        <div
          onClick={onOpenSettings}
          className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors"
          title="Account Settings"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-7 h-7 rounded-lg object-cover border border-white/20"
          />
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold text-white leading-tight">{user.name}</div>
            <div className="text-[10px] font-mono text-brand uppercase font-bold">{user.tier} PLAN</div>
          </div>
        </div>
      </div>
    </header>
  );
};
