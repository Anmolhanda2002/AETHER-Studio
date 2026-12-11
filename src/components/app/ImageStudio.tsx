import React, { useState } from 'react';
import { STYLE_PRESETS } from '../../data/styles';
import { AspectRatio, GeneratedAsset, GenerationParams, UserProfile } from '../../types';
import { promptEnhancer } from '../../services/promptEnhancer';
import { aiService } from '../../services/aiService';
import { Button } from '../common/Button';
import { 
  Sparkles, 
  Wand2, 
  Download, 
  Share2, 
  Heart, 
  RotateCw, 
  Film, 
  Sliders, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  Copy, 
  Check, 
  Eye, 
  Maximize2 
} from 'lucide-react';

interface ImageStudioProps {
  user: UserProfile;
  initialPrompt?: string;
  onAssetGenerated: (asset: GeneratedAsset) => void;
  onBridgeToVideo: (imageUrl: string, prompt: string) => void;
  onOpenBilling: () => void;
  onInspect: (asset: GeneratedAsset) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ImageStudio: React.FC<ImageStudioProps> = ({
  user,
  initialPrompt = '',
  onAssetGenerated,
  onBridgeToVideo,
  onOpenBilling,
  onInspect,
  onShowToast
}) => {
  const [prompt, setPrompt] = useState(
    initialPrompt || "An ethereal biomechanical creature with shimmering crystal wings in a lush bioluminescent rain forest, 8k resolution, macro photography, Octane render."
  );
  const [negativePrompt, setNegativePrompt] = useState("blurry, bad anatomy, lowres, distorted faces, ugly, oversaturated");
  const [showNegative, setShowNegative] = useState(false);
  const [model, setModel] = useState("Aether Diffusion v3.5 (Ultra)");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");
  const [selectedStyle, setSelectedStyle] = useState("Cinematic Film");
  const [quality, setQuality] = useState<'Standard' | 'HD' | 'Ultra 8K'>('Ultra 8K');
  const [numOutputs, setNumOutputs] = useState<number>(1);
  const [seed, setSeed] = useState<number>(Math.floor(Math.random() * 90000000) + 10000000);
  const [cfgScale, setCfgScale] = useState<number>(7.5);
  const [steps, setSteps] = useState<number>(40);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [lastGeneratedAsset, setLastGeneratedAsset] = useState<GeneratedAsset | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const starterPrompts = [
    "A solarpunk floating sky sanctuary with cascading waterfalls at sunset, cinematic 8k",
    "Cyberpunk street noodle vendor beneath towering neon holographic billboards in torrential rain",
    "Haute couture model adorned in liquid gold fractal armor, high fashion studio lighting",
    "Minimalist brutalist villa overlooking a serene glacial fjord, misty dawn atmosphere"
  ];

  const aspectRatios: { label: AspectRatio; desc: string }[] = [
    { label: '16:9', desc: 'Landscape' },
    { label: '1:1', desc: 'Square' },
    { label: '9:16', desc: 'Story/Reel' },
    { label: '4:3', desc: 'Classic' },
    { label: '21:9', desc: 'Ultrawide' }
  ];

  const handleEnhancePrompt = () => {
    const enhanced = promptEnhancer.enhance(prompt, selectedStyle);
    setPrompt(enhanced);
    onShowToast("Prompt enhanced with cinematic tokens!", "success");
  };

  const handleGenerate = async () => {
    if (user.credits < 2) {
      onShowToast("Insufficient credits. 2 credits required.", "error");
      onOpenBilling();
      return;
    }

    setIsGenerating(true);
    setProgressPercent(0);

    try {
      const asset = await aiService.generateImage({
        type: 'image',
        prompt,
        negativePrompt,
        model,
        aspectRatio,
        style: selectedStyle,
        seed,
        cfgScale,
        steps,
        quality
      }, (p, msg) => {
        setProgressPercent(p);
        setProgressMessage(msg);
      });

      setLastGeneratedAsset(asset);
      onAssetGenerated(asset);
      if (asset.isSample) {
        const wait = aiService.liveRenderWaitSeconds();
        onShowToast(
          wait > 0
            ? `Free live renders are limited to 1 every 45s. Showing a style sample (no credits used). Next live render in ${wait}s.`
            : "The live image service didn't respond. Showing a style sample (no credits used).",
          "info"
        );
      } else {
        onShowToast("Your creation is ready!", "success");
      }
      // regenerate seed for next run
      setSeed(Math.floor(Math.random() * 90000000) + 10000000);
    } catch (err: any) {
      onShowToast(err.message || "Generation failed. Try again.", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = () => {
    if (!lastGeneratedAsset) return;
    navigator.clipboard.writeText(lastGeneratedAsset.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
    onShowToast("Prompt copied to clipboard", "info");
  };

  const handleDownload = () => {
    if (!lastGeneratedAsset) return;
    aiService.downloadMedia(lastGeneratedAsset.url, `aether-${lastGeneratedAsset.id}.png`);
    onShowToast("Download started!", "success");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
      {/* Left Generation Workspace Controls (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="glass-panel-elevated rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand" />
              <h2 className="text-base font-bold text-white tracking-tight">AI Image Studio</h2>
            </div>
            <div className="flex items-center gap-1 text-xs text-brand font-mono bg-brand/10 px-2.5 py-1 rounded-lg border border-brand/20">
              <Zap className="w-3 h-3 fill-brand" />
              <span>Costs 2 Credits</span>
            </div>
          </div>

          {/* Prompt Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Prompt Text
              </label>
              <button
                onClick={handleEnhancePrompt}
                className="flex items-center gap-1 text-xs text-brand hover:text-cyan-300 transition-colors"
                title="Enhance with cinematic lighting & camera details"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span className="font-semibold">AI Magic Enhance</span>
              </button>
            </div>

            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your scene in rich visual detail..."
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand transition-all resize-none font-sans"
            />

            {/* Quick Inspiration Sparks */}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {starterPrompts.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(s)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-colors truncate max-w-full text-left"
                >
                  {s.slice(0, 36)}...
                </button>
              ))}
            </div>
          </div>

          {/* Negative Prompt Collapsible */}
          <div>
            <button
              onClick={() => setShowNegative(!showNegative)}
              className="flex items-center justify-between w-full text-xs font-medium text-slate-400 hover:text-white py-1"
            >
              <span>Negative Prompt (Exclusions)</span>
              {showNegative ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {showNegative && (
              <input
                type="text"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                placeholder="What to avoid (e.g. blurry, low quality, distorted)"
                className="w-full mt-2 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand font-mono"
              />
            )}
          </div>

          {/* Model Selector */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
              Neural Diffusion Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-brand font-medium"
            >
              <option value="Aether Diffusion v3.5 (Ultra)" className="bg-slate-900 text-white">
                Aether Diffusion v3.5 (Ultra 8K) — Highest Fidelity
              </option>
              <option value="Flux Realism XL" className="bg-slate-900 text-white">
                Flux Realism XL — Hyper-photorealistic portraits
              </option>
              <option value="SDXL Turbo Lightning" className="bg-slate-900 text-white">
                SDXL Turbo Lightning — Sub-second rapid concepts
              </option>
            </select>
          </div>

          {/* Aspect Ratio Selector */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
              Aspect Ratio
            </label>
            <div className="grid grid-cols-5 gap-2">
              {aspectRatios.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setAspectRatio(item.label)}
                  className={`p-2 rounded-xl text-center border transition-all ${
                    aspectRatio === item.label
                      ? 'bg-brand/15 border-brand text-brand shadow-glow-sm'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="text-xs font-mono font-bold">{item.label}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Style Presets Grid */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
              Style Preset
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STYLE_PRESETS.slice(0, 8).map((st) => (
                <button
                  key={st.id}
                  onClick={() => setSelectedStyle(st.name)}
                  className={`p-1.5 rounded-xl text-left border transition-all flex flex-col items-center text-center ${
                    selectedStyle === st.name
                      ? 'bg-brand/15 border-brand text-white'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <img
                    src={st.thumbnail}
                    alt={st.name}
                    className="w-full aspect-square rounded-lg object-cover mb-1.5"
                  />
                  <span className="text-[11px] font-semibold truncate w-full">{st.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Collapsible (Seed, CFG, Steps) */}
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center justify-between w-full text-xs font-medium text-slate-400 hover:text-white"
            >
              <div className="flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-brand" />
                <span>Advanced Parameters (Seed, CFG, Steps)</span>
              </div>
              {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showAdvanced && (
              <div className="space-y-4 pt-4 mt-2">
                {/* Seed */}
                <div>
                  <div className="flex justify-between text-xs mb-1 text-slate-300">
                    <span>Seed</span>
                    <button
                      onClick={() => setSeed(Math.floor(Math.random() * 90000000) + 10000000)}
                      className="text-brand hover:underline font-mono"
                    >
                      Randomize
                    </button>
                  </div>
                  <input
                    type="number"
                    value={seed}
                    onChange={(e) => setSeed(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs font-mono text-white"
                  />
                </div>

                {/* CFG Scale */}
                <div>
                  <div className="flex justify-between text-xs mb-1 text-slate-300">
                    <span>CFG Prompt Guidance: {cfgScale}</span>
                    <span className="text-slate-500 font-mono">1.0 - 15.0</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="0.5"
                    value={cfgScale}
                    onChange={(e) => setCfgScale(Number(e.target.value))}
                    className="w-full accent-brand cursor-pointer"
                  />
                </div>

                {/* Steps */}
                <div>
                  <div className="flex justify-between text-xs mb-1 text-slate-300">
                    <span>Sampling Steps: {steps}</span>
                    <span className="text-slate-500 font-mono">20 - 60</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="60"
                    step="5"
                    value={steps}
                    onChange={(e) => setSteps(Number(e.target.value))}
                    className="w-full accent-brand cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Primary Action Button */}
          <div className="pt-2">
            <Button
              variant="primary"
              size="xl"
              className="w-full"
              isLoading={isGenerating}
              icon={<Sparkles className="w-5 h-5" />}
              onClick={handleGenerate}
            >
              {isGenerating ? 'Synthesizing 8K Render...' : 'Generate AI Image (2 Credits)'}
            </Button>
          </div>
        </div>
      </div>

      {/* Right Generation Canvas & Result Panel (7 cols) */}
      <div className="lg:col-span-7">
        <div className="glass-panel-elevated rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl min-h-[580px] flex flex-col justify-between">
          {/* Top Canvas Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse" />
              <span className="font-semibold text-white">Interactive Viewport Canvas</span>
            </div>
            {lastGeneratedAsset && (
              <span className="font-mono text-slate-400">
                Seed: {lastGeneratedAsset.seed}
              </span>
            )}
          </div>

          {/* Canvas Center Area */}
          <div className="my-auto py-4 flex items-center justify-center">
            {/* 1. Loading State */}
            {isGenerating && (
              <div className="w-full max-w-md p-8 rounded-2xl bg-black/60 border border-white/10 text-center backdrop-blur-md animate-in fade-in">
                <div className="relative w-20 h-20 mx-auto mb-5">
                  <div className="absolute inset-0 rounded-full border-2 border-brand/20 border-t-brand animate-spin" />
                  <div className="absolute inset-2 rounded-full border-2 border-purple-500/20 border-b-purple-400 animate-spin" style={{ animationDirection: 'reverse' }} />
                  <Sparkles className="absolute inset-0 m-auto w-7 h-7 text-brand" />
                </div>
                <h3 className="text-lg font-bold text-white">Creating your masterpiece...</h3>
                <p className="text-xs text-brand font-mono mt-1.5">{progressMessage}</p>

                {/* Progress bar */}
                <div className="w-full h-2.5 bg-white/10 rounded-full mt-5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand to-cyan-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
                  <span>{progressPercent}% Complete</span>
                  <span>40 Latent Steps</span>
                </div>
              </div>
            )}

            {/* 2. Completed State */}
            {!isGenerating && lastGeneratedAsset && (
              <div className="w-full space-y-4">
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10 group">
                  <img
                    src={lastGeneratedAsset.url}
                    alt={lastGeneratedAsset.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85';
                    }}
                  />

                  {/* Top floating badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-black/70 text-brand border border-brand/30 backdrop-blur-md">
                      8K RESOLUTION
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-black/70 text-white border border-white/10 backdrop-blur-md">
                      {lastGeneratedAsset.aspectRatio}
                    </span>
                  </div>

                  {/* Inspect click overlay */}
                  <button
                    onClick={() => onInspect(lastGeneratedAsset)}
                    className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-colors"
                    title="Fullscreen Inspect"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Generated Prompt Box */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-slate-300">Prompt Used</span>
                    <button
                      onClick={handleCopyPrompt}
                      className="flex items-center gap-1 text-xs text-brand hover:underline"
                    >
                      {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPrompt ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    "{lastGeneratedAsset.prompt}"
                  </p>
                </div>
              </div>
            )}

            {/* 3. Empty State (Before Generation) */}
            {!isGenerating && !lastGeneratedAsset && (
              <div className="text-center max-w-sm py-12 px-6">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-brand">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">Your generated creations will appear here</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Enter your prompt idea in the studio panel on the left, pick an aesthetic style, and click Generate.
                </p>
              </div>
            )}
          </div>

          {/* Action Toolbar on Completion */}
          {lastGeneratedAsset && !isGenerating && (
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Download className="w-4 h-4" />}
                  onClick={handleDownload}
                >
                  Download 8K PNG
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Film className="w-4 h-4 text-purple-400" />}
                  onClick={() => onBridgeToVideo(lastGeneratedAsset.url, lastGeneratedAsset.prompt)}
                >
                  Create Video from this Image
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<RotateCw className="w-3.5 h-3.5" />}
                  onClick={handleGenerate}
                >
                  Regenerate
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
