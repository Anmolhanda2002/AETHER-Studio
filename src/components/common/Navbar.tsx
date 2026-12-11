import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { UserProfile } from '../../types';
import { 
  Sparkles, 
  Zap, 
  Menu, 
  X, 
  Compass, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Layers, 
  ChevronRight,
  User as UserIcon,
  Crown
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  activeTab: string;
  onNavigate: (section: string) => void;
  onOpenAuth: () => void;
  onOpenBilling: () => void;
  onLaunchStudio: (initialMode?: 'image' | 'video' | 'image-to-video') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onNavigate,
  onOpenAuth,
  onOpenBilling,
  onLaunchStudio
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'AI Image', target: 'image-section', icon: <ImageIcon className="w-3.5 h-3.5" /> },
    { label: 'AI Video', target: 'video-section', icon: <VideoIcon className="w-3.5 h-3.5" /> },
    { label: 'Image → Motion', target: 'image-to-video', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { label: 'Explore', target: 'explore', icon: <Compass className="w-3.5 h-3.5" /> },
    { label: 'Pricing', target: 'pricing', icon: <Crown className="w-3.5 h-3.5" /> },
    { label: 'Features', target: 'features', icon: <Layers className="w-3.5 h-3.5" /> }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#07090f]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate('hero')}
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-brand via-cyan-400 to-purple-600 p-[1px] shadow-glow-sm group-hover:shadow-glow-brand transition-all">
              <div className="w-full h-full bg-[#090b12] rounded-[11px] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="navG" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00F0FF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <polygon points="50,15 85,75 50,62 15,75" fill="url(#navG)" />
                  <circle cx="50" cy="46" r="6" fill="#ffffff" />
                </svg>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                AETHER
              </span>
              <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded font-mono font-bold bg-white/10 text-brand border border-brand/20">
                STUDIO
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => onNavigate(link.target)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Credit Pill */}
            <button
              onClick={onOpenBilling}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand/10 border border-brand/25 text-xs font-medium text-brand hover:bg-brand/20 transition-all"
              title="Click to recharge credits or view plans"
            >
              <Zap className="w-3.5 h-3.5 fill-brand" />
              <span>{user.credits} Credits</span>
            </button>

            {/* User Profile / Sign in */}
            {user ? (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-lg object-cover border border-white/20"
                />
                <span className="text-xs font-medium text-slate-200 hidden md:inline">
                  {user.name.split(' ')[0]}
                </span>
              </button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenAuth}
              >
                Sign In
              </Button>
            )}

            {/* Launch Studio CTA */}
            <Button
              variant="primary"
              size="sm"
              icon={<Sparkles className="w-3.5 h-3.5" />}
              onClick={() => onLaunchStudio('image')}
            >
              Start Creating
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenBilling}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand/10 border border-brand/30 text-xs font-mono text-brand"
            >
              <Zap className="w-3 h-3 fill-brand" />
              <span>{user.credits}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-3 p-4 rounded-2xl glass-panel-elevated border border-white/10 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => {
                    onNavigate(link.target);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 text-left"
                >
                  <div className="flex items-center gap-2.5">
                    {link.icon}
                    <span>{link.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  icon={<Sparkles className="w-4 h-4" />}
                  onClick={() => {
                    onLaunchStudio('image');
                    setMobileMenuOpen(false);
                  }}
                >
                  Launch Creative Studio
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      onOpenBilling();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Billing ({user.credits} cr)
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      onOpenAuth();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Account
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
