import React, { useState } from 'react';
import { Button } from '../common/Button';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Flame, 
  Sliders, 
  Film, 
  Image as ImageIcon 
} from 'lucide-react';

interface HeroProps {
  onLaunchStudio: (mode?: 'image' | 'video' | 'image-to-video', initialPrompt?: string) => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLaunchStudio, onExplore }) => {
  const [activeMediaType, setActiveMediaType] = useState<'image' | 'video'>('video');

  const heroImage = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85";
  const heroVideo = "https://assets.mixkit.co/videos/42998/42998-720.mp4";

  const heroPrompt = activeMediaType === 'video'
    ? "Cinematic drone tracking shot through a rain-drenched Neo-Tokyo alleyway at midnight, flickering neon signs reflecting in puddles, 60fps photorealistic motion."
    : "An ethereal ballerina performing in zero gravity, dress made of shimmering stardust and cosmic nebulas, 8k resolution, cinematic lighting, Octane render.";

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background glowing ambient orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-brand/15 via-purple-600/10 to-transparent blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-brand/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-brand/40 backdrop-blur-md transition-all cursor-pointer group">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="text-xs font-medium text-slate-200">
              Introducing <strong className="text-white">Aether Diffusion v3.5</strong> &amp; <strong className="text-brand">Temporal Video v2.1</strong>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand group-hover:translate-x-0.5 transition-all" />
          </div>
        </div>

        {/* Editorial Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-sans leading-[1.08]">
            Create Anything.{' '}
            <span className="text-gradient-cyan block sm:inline">
              Bring It to Life.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Generate stunning 8K photorealistic imagery and cinematic generative videos from a simple idea, prompt, or reference image.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="xl"
              icon={<Sparkles className="w-5 h-5" />}
              onClick={() => onLaunchStudio('image')}
              className="w-full sm:w-auto"
            >
              Start Creating Free
            </Button>
            <Button
              variant="secondary"
              size="xl"
              icon={<Play className="w-4 h-4 fill-current" />}
              onClick={onExplore}
              className="w-full sm:w-auto"
            >
              Explore Creations
            </Button>
          </div>

          {/* Micro Trust Indicators */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-brand" />
              100 Free Credits to start
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Commercial Rights Included
            </span>
            <span className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              Sub-second diffusion latency
            </span>
          </div>
        </div>

        {/* Interactive Hero Showcase Visual */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          {/* Outer glow ring */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-brand/40 via-purple-500/30 to-brand/40 rounded-3xl blur-xl opacity-60 pointer-events-none" />

          {/* Showcase Card */}
          <div className="relative glass-panel-elevated rounded-2xl border border-white/15 overflow-hidden shadow-2xl">
            {/* Top Showcase Toolbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
                  Aether Interactive Engine Viewport
                </span>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => setActiveMediaType('image')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    activeMediaType === 'image'
                      ? 'bg-brand text-slate-950 font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>8K Image</span>
                </button>
                <button
                  onClick={() => setActiveMediaType('video')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    activeMediaType === 'video'
                      ? 'bg-brand text-slate-950 font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>60fps Video</span>
                </button>
              </div>
            </div>

            {/* Media Content Window */}
            <div className="relative aspect-[16/9] w-full bg-black overflow-hidden flex items-center justify-center">
              {activeMediaType === 'video' ? (
                <CustomVideoPlayer
                  src={heroVideo}
                  poster="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80"
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={heroImage}
                  alt="Aether Synthetic Generation"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              )}

              {/* Floating Prompt Pill */}
              <div className="absolute bottom-4 inset-x-4 sm:inset-x-8 p-3.5 sm:p-4 rounded-xl glass-panel-elevated border border-white/15 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="p-2 rounded-lg bg-brand/10 border border-brand/20 text-brand flex-shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                      Active Generation Prompt
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-white line-clamp-1">
                      "{heroPrompt}"
                    </p>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onLaunchStudio(activeMediaType, heroPrompt)}
                  className="flex-shrink-0 text-xs"
                >
                  Remix This
                </Button>
              </div>
            </div>
          </div>

          {/* Floating Accents */}
          <div className="hidden lg:flex items-center gap-3 absolute -bottom-6 -left-6 p-3 rounded-xl glass-panel border border-white/15 shadow-xl animate-float">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Temporal Consistency</div>
              <div className="text-[11px] font-mono text-emerald-400">99.4% Optical Coherence</div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 absolute -top-6 -right-6 p-3 rounded-xl glass-panel border border-white/15 shadow-xl">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Dual Diffusion Pipeline</div>
              <div className="text-[11px] font-mono text-purple-300">Latent 64-Tensor Float16</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
