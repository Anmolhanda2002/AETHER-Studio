import React, { useState } from 'react';
import { Button } from './Button';
import { ArrowRight, CheckCircle2, Globe, Shield, Terminal, Zap } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
  onLaunchStudio: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onLaunchStudio }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#05060a] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Background ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-brand/5 to-transparent blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Newsletter (Col 1-2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-brand via-cyan-400 to-purple-600 p-[1px] shadow-glow-sm">
                <div className="w-full h-full bg-[#090b12] rounded-[11px] flex items-center justify-center">
                  <svg className="w-4 h-4" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="footerG" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00F0FF" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                    <polygon points="50,15 85,75 50,62 15,75" fill="url(#footerG)" />
                    <circle cx="50" cy="46" r="6" fill="#ffffff" />
                  </svg>
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                AETHER <span className="text-brand text-xs font-mono font-normal">STUDIO</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Next-generation synthetic creation engine. Generate ultra-photorealistic 8K imagery, cinematic generative video, and fluid motion from pure language.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-300 block mb-2">
                Join the Synthetic Creative Digest
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>You're subscribed! Early model checkpoints sent weekly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter creative email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand/50 transition-colors"
                  />
                  <Button variant="primary" size="sm" type="submit">
                    Join
                  </Button>
                </form>
              )}
            </div>

            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Neural Clusters Operational (99.98%)</span>
            </div>
          </div>

          {/* Product Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">Product</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onNavigate('image-section')} className="hover:text-brand transition-colors">AI Image Diffusion</button></li>
              <li><button onClick={() => onNavigate('video-section')} className="hover:text-brand transition-colors">AI Video Synthesis</button></li>
              <li><button onClick={() => onNavigate('image-to-video')} className="hover:text-brand transition-colors">Image → Motion</button></li>
              <li><button onClick={() => onNavigate('explore')} className="hover:text-brand transition-colors">Explore Gallery</button></li>
              <li><button onClick={() => onLaunchStudio()} className="hover:text-brand transition-colors">Creative Studio</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-brand transition-colors">Subscription Plans</button></li>
            </ul>
          </div>

          {/* Resources Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">Resources</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#prompting" onClick={(e) => { e.preventDefault(); onLaunchStudio(); }} className="hover:text-brand transition-colors">Prompt Cookbook</a></li>
              <li><a href="#docs" onClick={(e) => { e.preventDefault(); onNavigate('features'); }} className="hover:text-brand transition-colors">API Documentation</a></li>
              <li><a href="#models" onClick={(e) => { e.preventDefault(); onNavigate('features'); }} className="hover:text-brand transition-colors">Model Benchmarks</a></li>
              <li><a href="#showcase" onClick={(e) => { e.preventDefault(); onNavigate('explore'); }} className="hover:text-brand transition-colors">Discord Community</a></li>
              <li><a href="#status" onClick={(e) => { e.preventDefault(); }} className="hover:text-brand transition-colors">Latency Metrics</a></li>
            </ul>
          </div>

          {/* Company Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">Company</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('hero'); }} className="hover:text-brand transition-colors">About Aether</a></li>
              <li><a href="#research" onClick={(e) => { e.preventDefault(); onNavigate('features'); }} className="hover:text-brand transition-colors">AI Research Lab</a></li>
              <li><a href="#careers" onClick={(e) => { e.preventDefault(); }} className="hover:text-brand transition-colors flex items-center gap-1.5">Careers <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 text-[10px]">Hiring</span></a></li>
              <li><a href="#brand" onClick={(e) => { e.preventDefault(); }} className="hover:text-brand transition-colors">Press & Media Kit</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); }} className="hover:text-brand transition-colors">Contact Enterprise</a></li>
            </ul>
          </div>

          {/* Legal Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">Trust & Legal</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-brand transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-brand transition-colors">Terms of Service</a></li>
              <li><a href="#commercial" onClick={(e) => e.preventDefault()} className="hover:text-brand transition-colors">Commercial Rights</a></li>
              <li><a href="#ethics" onClick={(e) => e.preventDefault()} className="hover:text-brand transition-colors">Ethical AI Charter</a></li>
              <li><a href="#cookies" onClick={(e) => e.preventDefault()} className="hover:text-brand transition-colors">Cookie Preferences</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 AETHER STUDIO TECHNOLOGIES INC. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-brand" />
              Global Edge CDN
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              SOC2 Type II Certified
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              v3.5.2 Engine
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
