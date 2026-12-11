import React from 'react';
import { 
  Sparkles, 
  Film, 
  Repeat, 
  Layers, 
  Palette, 
  Zap, 
  History, 
  Share2, 
  Sliders, 
  ShieldCheck 
} from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-5 h-5 text-brand" />,
      title: 'AI Image Generation',
      description: 'Generate hyper-realistic 8K images from text with unprecedented prompt fidelity and physical lighting simulation.'
    },
    {
      icon: <Film className="w-5 h-5 text-purple-400" />,
      title: 'AI Video Generation',
      description: 'Create cinematic 60fps continuous videos from text with natural motion physics and zero morphing artifacts.'
    },
    {
      icon: <Repeat className="w-5 h-5 text-emerald-400" />,
      title: 'Image to Video Motion',
      description: 'Breathe life into any static illustration, photo, or 3D render with customizable virtual camera trajectories.'
    },
    {
      icon: <Layers className="w-5 h-5 text-amber-400" />,
      title: 'Creative Variations',
      description: 'Generate 4x parallel latent variations of your best concepts to explore alternative angles and compositions.'
    },
    {
      icon: <Palette className="w-5 h-5 text-pink-400" />,
      title: 'Custom Visual Styles',
      description: 'Choose from 20+ fine-tuned aesthetic presets including Photoreal, Macro Cinema, Anime 4K, and 3D Octane.'
    },
    {
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      title: 'Ultra-Fast Generation',
      description: 'Accelerated FP16 tensor core infrastructure provides lightning-fast generation without sacrificing micro-detail.'
    },
    {
      icon: <History className="w-5 h-5 text-cyan-400" />,
      title: 'Cloud History & Assets',
      description: 'Seamlessly access, search, and manage all your past creations, seeds, prompts, and aspect ratios in one place.'
    },
    {
      icon: <Share2 className="w-5 h-5 text-indigo-400" />,
      title: 'Lossless Download & Export',
      description: 'Download full-resolution uncompressed PNGs and high-bitrate MP4s with full commercial usage rights.'
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#06080d] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono mb-3">
            <Sliders className="w-3.5 h-3.5 text-brand" />
            <span>STUDIO CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineered for Serious Creators
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Everything you need to produce commercial-grade visual assets for games, films, advertising, and digital products.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
