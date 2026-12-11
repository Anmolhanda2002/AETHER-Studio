import React, { useState } from 'react';
import { SAMPLE_CREATIONS } from '../../data/sampleCreations';
import { GeneratedAsset } from '../../types';
import { Button } from '../common/Button';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { 
  Film, 
  Play, 
  Sparkles, 
  Sliders, 
  Video, 
  Compass, 
  Clock, 
  Repeat, 
  ArrowRight,
  Eye
} from 'lucide-react';

interface VideoSectionProps {
  onInspect: (asset: GeneratedAsset) => void;
  onRemix: (asset: GeneratedAsset) => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ onInspect, onRemix }) => {
  const videoCreations = SAMPLE_CREATIONS.filter(item => item.type === 'video');
  const [activeFeatured, setActiveFeatured] = useState<GeneratedAsset>(videoCreations[0]);

  const motionTypes = [
    { title: 'Text → Video', desc: 'Direct prompt to 60fps cinematic sequence' },
    { title: 'Image → Video', desc: 'Animate static stills with camera physics' },
    { title: 'Product Commercials', desc: 'Dynamic lighting & 360 degree turntable orbits' },
    { title: 'Cinematic Drone', desc: 'Sweeping continuous landscape tracking shots' }
  ];

  return (
    <section id="video-section" className="py-24 bg-[#080a11] relative overflow-hidden border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-3">
              <Film className="w-3.5 h-3.5" />
              <span>TEMPORAL VIDEO SYNTHESIS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Give Your Ideas Motion
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-3">
              Transform conceptual text and static images into seamless 60fps high-definition videos with controllable camera dynamics and fluid physics.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            icon={<Video className="w-4 h-4" />}
            onClick={() => onRemix(activeFeatured)}
          >
            Launch Video Studio
          </Button>
        </div>

        {/* Feature Motion Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {motionTypes.map((type, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl glass-panel border border-white/5 hover:border-purple-500/30 transition-colors"
            >
              <div className="text-xs font-mono text-purple-400 font-semibold mb-1">0{idx + 1}</div>
              <div className="text-sm font-bold text-white mb-1">{type.title}</div>
              <div className="text-xs text-slate-400 leading-snug">{type.desc}</div>
            </div>
          ))}
        </div>

        {/* Cinematic Master Video Player (Featured) */}
        <div className="glass-panel-elevated rounded-3xl border border-white/15 p-6 lg:p-8 shadow-2xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Video Viewport (7 cols) */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/10">
                <CustomVideoPlayer
                  key={activeFeatured.id}
                  src={activeFeatured.url}
                  poster={activeFeatured.thumbnailUrl}
                  autoPlay
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Video Meta & Controls (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-purple-500/20 text-purple-300 font-bold">
                    FEATURED 60FPS SYNTHESIS
                  </span>
                  <span className="px-2 py-0.5 rounded-lg text-xs font-mono bg-white/10 text-slate-300">
                    {activeFeatured.duration || 8}s Duration
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Motion Score: 9.8/10
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {activeFeatured.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed p-3.5 rounded-xl bg-black/40 border border-white/10">
                  "{activeFeatured.prompt}"
                </p>
              </div>

              {/* Technical Specifications */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Camera</span>
                  <span className="text-xs font-semibold text-white">{activeFeatured.cameraMotion || 'Orbit'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Coherence</span>
                  <span className="text-xs font-semibold text-emerald-400">99.2% Fluid</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Frame Rate</span>
                  <span className="text-xs font-semibold text-brand">60 FPS Native</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center gap-3">
                <Button
                  variant="primary"
                  size="md"
                  className="flex-1"
                  icon={<Sparkles className="w-4 h-4" />}
                  onClick={() => onRemix(activeFeatured)}
                >
                  Generate Similar Video
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => onInspect(activeFeatured)}
                >
                  Inspect
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid Reel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoCreations.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveFeatured(video)}
              className={`p-4 rounded-2xl glass-panel border transition-all cursor-pointer ${
                activeFeatured.id === video.id
                  ? 'border-purple-500/60 shadow-glow-purple bg-purple-950/20'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-3 bg-black">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-black/60 text-brand border border-white/20 flex items-center justify-center">
                    <Play className="w-4 h-4 fill-brand ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 text-white">
                  {video.duration || 8}s
                </span>
              </div>
              <h4 className="text-xs font-semibold text-white truncate">{video.title}</h4>
              <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">"{video.prompt}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
