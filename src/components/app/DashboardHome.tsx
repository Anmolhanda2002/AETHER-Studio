import React from 'react';
import { GeneratedAsset, UserProfile } from '../../types';
import { Button } from '../common/Button';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Repeat, 
  Layers, 
  Zap, 
  ArrowRight, 
  History, 
  Heart, 
  Download, 
  Eye, 
  Wand2 
} from 'lucide-react';

interface DashboardHomeProps {
  user: UserProfile;
  history: GeneratedAsset[];
  onSelectAction: (view: string, initialPrompt?: string) => void;
  onInspect: (asset: GeneratedAsset) => void;
  onRemix: (asset: GeneratedAsset) => void;
  onOpenBilling: () => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  user,
  history,
  onSelectAction,
  onInspect,
  onRemix,
  onOpenBilling
}) => {
  const dailyPrompts = [
    {
      title: "Cyberpunk Mumbai 2099",
      prompt: "Cinematic wide-angle shot of Cyberpunk Mumbai in 2099, futuristic Queen Necklace Marine Drive with glowing neon lotus holograms, 60fps.",
      type: "video" as const
    },
    {
      title: "Royal Jaipur Palace",
      prompt: "Epic Indian heritage cinema, grand Rajasthani palace, intricate marble jharokhas, golden hour volumetric sun rays, 8k render.",
      type: "image" as const
    },
    {
      title: "Vedic Quantum Temple",
      prompt: "Ancient Indian temple architecture with floating quantum energy orbs and holographic Sanskrit glyphs, Octane 3D render.",
      type: "video" as const
    },
    {
      title: "Himalayan Drone Sunrise",
      prompt: "Majestic 4K drone sweep through mist-covered Himalayan peaks at golden dawn, ancient Buddhist monastery on mountain cliff edge.",
      type: "image" as const
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Top Welcome Banner */}
      <div className="relative rounded-3xl p-6 sm:p-8 overflow-hidden glass-panel-elevated border border-white/10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-brand/20 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/25 text-brand text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WELCOME TO AETHER STUDIO</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            What do you want to create today, {user.name.split(' ')[0]}?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Harness high-speed neural diffusion and temporal video synthesis. Pick a creation mode below to start.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBilling}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-brand/30 transition-colors text-xs text-slate-300"
            >
              <Zap className="w-3.5 h-3.5 text-brand fill-brand" />
              <span>
                Credit Balance: <strong className="text-white font-mono">{user.credits}</strong> / {user.maxCredits}
              </span>
            </button>
            <span className="text-xs text-slate-500 font-mono">
              Model v3.5 Latency: <strong className="text-emerald-400">0.98s</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Creation Mode Launch Cards (Section 17) */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>Creation Launchpads</span>
          <span className="text-xs font-normal text-slate-400 font-mono">Select workspace</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Generate Image */}
          <div
            onClick={() => onSelectAction('image-studio')}
            className="group p-6 rounded-2xl glass-panel border border-white/10 hover:border-brand/50 transition-all duration-300 shadow-lg hover:shadow-glow-sm cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-brand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ImageIcon className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-white group-hover:text-brand transition-colors">
                  Generate AI Image
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand/20 text-brand font-bold">
                  8K ULTRA
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Transform any prompt into studio-grade concept art, realistic photography, or stylized digital illustrations.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5 text-xs font-medium text-brand">
              <span>Launch Image Studio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Generate Video */}
          <div
            onClick={() => onSelectAction('video-studio')}
            className="group p-6 rounded-2xl glass-panel border border-white/10 hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-glow-purple cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <VideoIcon className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  Generate AI Video
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold">
                  60 FPS
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Direct cinematic generative videos with camera motions, optical flow control, and temporal stability.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5 text-xs font-medium text-purple-400">
              <span>Launch Video Studio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Image to Video */}
          <div
            onClick={() => onSelectAction('image-to-video')}
            className="group p-6 rounded-2xl glass-panel border border-white/10 hover:border-emerald-500/50 transition-all duration-300 shadow-lg cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Repeat className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Image → Video Motion
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  ANIMATE
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Animate any static picture, concept still, or artwork with virtual camera orbit, zoom, or pan physics.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5 text-xs font-medium text-emerald-400">
              <span>Animate Stills</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Daily Inspiration Carousel */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-brand" />
            <span>Daily Prompt Sparks</span>
          </h2>
          <span className="text-xs text-slate-400">Click any idea to preload into studio</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dailyPrompts.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onSelectAction(item.type === 'video' ? 'video-studio' : 'image-studio', item.prompt)}
              className="p-4 rounded-xl glass-panel border border-white/10 hover:border-brand/40 hover:bg-white/[0.04] transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white group-hover:text-brand transition-colors">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-slate-300">
                    {item.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">
                  "{item.prompt}"
                </p>
              </div>

              <div className="mt-3 flex items-center gap-1 text-[11px] text-brand font-medium">
                <span>Try this prompt</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Generations Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <History className="w-4 h-4 text-purple-400" />
            <span>Recent Generations</span>
          </h2>
          <button
            onClick={() => onSelectAction('history')}
            className="text-xs text-brand hover:underline font-medium"
          >
            View All History →
          </button>
        </div>

        {history.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {history.slice(0, 4).map((asset) => (
              <div
                key={asset.id}
                onClick={() => onInspect(asset)}
                className="group relative rounded-xl overflow-hidden glass-panel border border-white/10 hover:border-brand/40 transition-all cursor-pointer shadow-md"
              >
                <div className="aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={asset.thumbnailUrl || asset.url}
                    alt={asset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5 bg-black/40">
                  <div className="flex items-center justify-between text-[11px] text-white font-medium truncate">
                    <span className="truncate">{asset.title}</span>
                    <span className="text-[9px] font-mono text-brand ml-1">
                      {asset.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {asset.createdAt}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl glass-panel border border-white/10 text-center">
            <p className="text-xs text-slate-400">No creations yet. Launch an engine above to start!</p>
          </div>
        )}
      </div>
    </div>
  );
};
