import React from 'react';
import { 
  Home, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Repeat, 
  Compass, 
  History, 
  Heart, 
  CreditCard, 
  Settings, 
  Sparkles, 
  Globe, 
  ChevronLeft 
} from 'lucide-react';

interface AppSidebarProps {
  currentView: string;
  onSelectView: (view: string) => void;
  onReturnToLanding: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  currentView,
  onSelectView,
  onReturnToLanding
}) => {
  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" /> },
    { id: 'image-studio', label: 'Generate Image', icon: <ImageIcon className="w-4 h-4 text-brand" />, badge: '8K' },
    { id: 'video-studio', label: 'Generate Video', icon: <VideoIcon className="w-4 h-4 text-purple-400" />, badge: '60fps' },
    { id: 'image-to-video', label: 'Image → Video', icon: <Repeat className="w-4 h-4 text-emerald-400" /> },
    { id: 'explore-feed', label: 'Community Feed', icon: <Compass className="w-4 h-4" /> },
  ];

  const libraryItems = [
    { id: 'history', label: 'Generation History', icon: <History className="w-4 h-4" /> },
    { id: 'favorites', label: 'My Favorites', icon: <Heart className="w-4 h-4 text-pink-400" /> },
  ];

  const systemItems = [
    { id: 'billing', label: 'Billing & Plans', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings & API', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-16 lg:w-64 border-r border-white/10 bg-[#07090f]/95 backdrop-blur-xl h-screen sticky top-0 z-40 select-none">
        <div>
          {/* Top Brand Logo */}
          <div className="h-16 px-4 lg:px-6 flex items-center justify-between border-b border-white/10">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={onReturnToLanding}
            >
              <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-brand via-cyan-400 to-purple-600 p-[1px] shadow-glow-sm">
                <div className="w-full h-full bg-[#090b12] rounded-[11px] flex items-center justify-center">
                  <svg className="w-4 h-4" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="sideG" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00F0FF" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                    <polygon points="50,15 85,75 50,62 15,75" fill="url(#sideG)" />
                    <circle cx="50" cy="46" r="6" fill="#ffffff" />
                  </svg>
                </div>
              </div>
              <span className="hidden lg:inline text-base font-bold tracking-tight text-white font-sans">
                AETHER <span className="text-[10px] font-mono text-brand font-semibold">STUDIO</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
            {/* Create Group */}
            <div>
              <span className="hidden lg:block px-3 text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                Creation Studio
              </span>
              <div className="space-y-1">
                {mainNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectView(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      currentView === item.id
                        ? 'bg-brand/15 text-brand font-bold border border-brand/30 shadow-glow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                    title={item.label}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="hidden lg:inline truncate flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="hidden lg:inline text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-slate-300">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Assets Group */}
            <div>
              <span className="hidden lg:block px-3 text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                Your Library
              </span>
              <div className="space-y-1">
                {libraryItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectView(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      currentView === item.id
                        ? 'bg-brand/15 text-brand font-bold border border-brand/30 shadow-glow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                    title={item.label}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="hidden lg:inline truncate flex-1 text-left">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Account Group */}
            <div>
              <span className="hidden lg:block px-3 text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                Management
              </span>
              <div className="space-y-1">
                {systemItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectView(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      currentView === item.id
                        ? 'bg-brand/15 text-brand font-bold border border-brand/30 shadow-glow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                    title={item.label}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="hidden lg:inline truncate flex-1 text-left">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Exit to Landing */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onReturnToLanding}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 flex-shrink-0" />
            <span className="hidden lg:inline">Exit to Main Site</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#07090f]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around">
        <button
          onClick={() => onSelectView('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
            currentView === 'dashboard' ? 'text-brand font-bold' : 'text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>

        <button
          onClick={() => onSelectView('image-studio')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
            currentView === 'image-studio' ? 'text-brand font-bold' : 'text-slate-400'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Image</span>
        </button>

        <button
          onClick={() => onSelectView('video-studio')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
            currentView === 'video-studio' ? 'text-purple-400 font-bold' : 'text-slate-400'
          }`}
        >
          <VideoIcon className="w-4 h-4" />
          <span>Video</span>
        </button>

        <button
          onClick={() => onSelectView('history')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
            currentView === 'history' ? 'text-brand font-bold' : 'text-slate-400'
          }`}
        >
          <History className="w-4 h-4" />
          <span>History</span>
        </button>

        <button
          onClick={() => onSelectView('settings')}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
            currentView === 'settings' ? 'text-brand font-bold' : 'text-slate-400'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </nav>
    </>
  );
};
