import React, { useState } from 'react';
import { SAMPLE_CREATIONS } from '../../data/sampleCreations';
import { GeneratedAsset } from '../../types';
import { Button } from '../common/Button';
import { Sparkles, ArrowRight, Eye, Heart, Layers } from 'lucide-react';

interface ImageSectionProps {
  onInspect: (asset: GeneratedAsset) => void;
  onRemix: (asset: GeneratedAsset) => void;
}

export const ImageSection: React.FC<ImageSectionProps> = ({ onInspect, onRemix }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Cinematic',
    'Realistic',
    'Anime',
    '3D',
    'Architecture',
    'Fashion',
    'Fantasy'
  ];

  const imageCreations = SAMPLE_CREATIONS.filter(item => item.type === 'image');

  const filteredCreations = selectedCategory === 'All'
    ? imageCreations
    : imageCreations.filter(item => {
        const text = (item.style + ' ' + item.prompt).toLowerCase();
        return text.includes(selectedCategory.toLowerCase());
      });

  return (
    <section id="image-section" className="py-24 bg-[#06080d] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[300px] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-brand text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI IMAGE DIFFUSION ENGINE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Turn Words Into Visuals
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-3">
              From cinematic concept art to photorealistic portraits, generate studio-grade imagery with unparalleled prompt adherence and lighting fidelity.
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
            onClick={() => onRemix(imageCreations[0])}
          >
            Launch Image Studio
          </Button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-brand text-slate-950 font-bold shadow-glow-sm'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5 hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCreations.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-brand/40 transition-all duration-300 shadow-lg hover:shadow-glow-sm cursor-pointer"
              onClick={() => onInspect(item)}
            >
              {/* Image Container */}
              <div className="aspect-[4/5] w-full overflow-hidden bg-black/60">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium bg-black/70 border border-white/10 text-brand backdrop-blur-md">
                  {item.style}
                </span>
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-black/70 text-slate-300 border border-white/10 backdrop-blur-md">
                  8K
                </span>
              </div>

              {/* Hover Overlay with prompt, creator, and Create Similar */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-20">
                {/* Creator info */}
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={item.creator.avatar}
                    alt={item.creator.name}
                    className="w-6 h-6 rounded-full object-cover border border-brand/40"
                  />
                  <span className="text-xs font-medium text-white truncate">
                    {item.creator.name}
                  </span>
                </div>

                {/* Prompt snippet */}
                <p className="text-xs text-slate-200 line-clamp-3 leading-relaxed mb-4">
                  "{item.prompt}"
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1 text-xs py-1.5"
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemix(item);
                    }}
                  >
                    Create Similar
                  </Button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspect(item);
                    }}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                    title="Inspect details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
