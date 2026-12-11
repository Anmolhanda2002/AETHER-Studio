import React, { useState } from 'react';
import { GeneratedAsset } from '../../types';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { Button } from './Button';
import { aiService } from '../../services/aiService';
import { 
  Copy, 
  Download, 
  Heart, 
  Sparkles, 
  X, 
  Check, 
  Film, 
  Layers, 
  Sliders, 
  Hash, 
  ExternalLink 
} from 'lucide-react';

interface MediaViewerModalProps {
  asset: GeneratedAsset | null;
  isOpen: boolean;
  onClose: () => void;
  onRemix?: (asset: GeneratedAsset) => void;
  onToggleFavorite?: (id: string) => void;
  isFavorited?: boolean;
}

export const MediaViewerModal: React.FC<MediaViewerModalProps> = ({
  asset,
  isOpen,
  onClose,
  onRemix,
  onToggleFavorite,
  isFavorited = false
}) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [isLiked, setIsLiked] = useState(asset?.isLiked || false);
  const [likesCount, setLikesCount] = useState(asset?.likes || 0);

  if (!isOpen || !asset) return null;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(asset.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleToggleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount(prev => Math.max(0, prev - 1));
    } else {
      setIsLiked(true);
      setLikesCount(prev => prev + 1);
    }
    if (onToggleFavorite) {
      onToggleFavorite(asset.id);
    }
  };

  const handleDownload = () => {
    const ext = asset.type === 'video' ? 'mp4' : 'png';
    aiService.downloadMedia(asset.url, `aether-${asset.id}.${ext}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      {/* Main Container */}
      <div 
        className="relative w-full max-w-5xl z-10 glass-panel-elevated rounded-2xl shadow-modal border border-white/10 overflow-hidden flex flex-col lg:flex-row my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-xl bg-black/60 hover:bg-black/90 text-slate-300 hover:text-white border border-white/10 backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Preview (Left / Top on mobile) */}
        <div className="w-full lg:w-3/5 bg-black/60 flex items-center justify-center p-4 sm:p-6 relative min-h-[320px] lg:min-h-[500px]">
          {asset.type === 'video' ? (
            <CustomVideoPlayer 
              src={asset.url} 
              poster={asset.thumbnailUrl} 
              autoPlay 
              className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl" 
            />
          ) : (
            <img 
              src={asset.url} 
              alt={asset.title} 
              className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl" 
            />
          )}

          <div className="absolute bottom-6 left-6 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-black/70 border border-white/10 text-white backdrop-blur-md">
              {asset.type === 'video' ? '60 FPS VIDEO' : '8K ULTRA HD'}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-black/70 border border-white/10 text-brand backdrop-blur-md">
              {asset.aspectRatio}
            </span>
          </div>
        </div>

        {/* Metadata & Controls (Right) */}
        <div className="w-full lg:w-2/5 p-6 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-[85vh] bg-[#0c0f18]/90">
          <div>
            {/* Creator Row */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img 
                  src={asset.creator.avatar} 
                  alt={asset.creator.name} 
                  className="w-10 h-10 rounded-full object-cover border border-brand/30" 
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{asset.creator.name}</span>
                    {asset.creator.badge && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-brand/20 text-brand font-mono font-bold">
                        {asset.creator.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">{asset.creator.username}</span>
                </div>
              </div>

              {/* Likes & Views */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleLike}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                    isLiked || isFavorited
                      ? 'bg-pink-500/20 border-pink-500/40 text-pink-400' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked || isFavorited ? 'fill-pink-400' : ''}`} />
                  <span>{likesCount}</span>
                </button>
              </div>
            </div>

            {/* Prompt Box */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Prompt</span>
                <button
                  onClick={handleCopyPrompt}
                  className="flex items-center gap-1 text-xs text-brand hover:text-cyan-300 transition-colors"
                >
                  {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-sm text-slate-200 leading-relaxed font-sans select-all">
                "{asset.prompt}"
              </div>
            </div>

            {/* Negative Prompt */}
            {asset.negativePrompt && (
              <div className="mt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Negative Prompt
                </span>
                <p className="text-xs text-slate-400 p-2.5 rounded-lg bg-black/20 border border-white/5 font-mono">
                  {asset.negativePrompt}
                </p>
              </div>
            )}

            {/* Generation Parameters */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                  <Layers className="w-3.5 h-3.5 text-brand" />
                  <span>Model</span>
                </div>
                <div className="text-xs font-semibold text-white truncate">{asset.model}</div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Style Preset</span>
                </div>
                <div className="text-xs font-semibold text-white">{asset.style}</div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                  <Hash className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Seed</span>
                </div>
                <div className="text-xs font-mono text-white">{asset.seed}</div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                  <Sliders className="w-3.5 h-3.5 text-amber-400" />
                  <span>CFG Scale / Steps</span>
                </div>
                <div className="text-xs font-mono text-white">{asset.cfgScale} / {asset.steps}</div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
            <Button
              variant="primary"
              size="md"
              className="flex-1"
              icon={<Sparkles className="w-4 h-4" />}
              onClick={() => {
                if (onRemix) onRemix(asset);
                onClose();
              }}
            >
              Remix in Studio
            </Button>
            <Button
              variant="secondary"
              size="md"
              icon={<Download className="w-4 h-4" />}
              onClick={handleDownload}
            >
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
