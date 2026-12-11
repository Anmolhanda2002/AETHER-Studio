import React, { useState } from 'react';
import { Button } from '../common/Button';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { AspectRatio, MediaType } from '../../types';
import { buildLiveAiImageUrl, requestLiveImage, pickStyleSample } from '../../services/aiService';
import { 
  Sparkles, 
  Wand2, 
  Maximize2, 
  RotateCw, 
  Download, 
  Layers, 
  Sliders, 
  Film, 
  Image as ImageIcon,
  CheckCircle2,
  Clock
} from 'lucide-react';

interface GeneratorPreviewProps {
  onLaunchStudio: (mode?: 'image' | 'video' | 'image-to-video', initialPrompt?: string) => void;
}

export const GeneratorPreview: React.FC<GeneratorPreviewProps> = ({ onLaunchStudio }) => {
  const [mediaType, setMediaType] = useState<MediaType>('image');
  const [prompt, setPrompt] = useState(
    'A futuristic city floating above the ocean at sunset, neon towers, bioluminescent reflections, cinematic lighting, 8k resolution'
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [style, setStyle] = useState('Cinematic Film');
  const [quality, setQuality] = useState<'Standard' | 'HD' | 'Ultra 8K'>('Ultra 8K');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  
  // Current active preview result
  const [previewResult, setPreviewResult] = useState<{
    url: string;
    type: MediaType;
    prompt: string;
    aspectRatio: AspectRatio;
  }>({
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    type: 'image',
    prompt: 'A futuristic city floating above the ocean at sunset, neon towers, bioluminescent reflections, cinematic lighting, 8k resolution',
    aspectRatio: '16:9'
  });

  const promptSuggestions = [
    "Cyberpunk Mumbai 2099 Marine Drive with neon lotus holograms, 8k",
    "Royal Rajasthani palace with ornate marble jharokhas at golden hour, 8k",
    "A futuristic solarpunk city floating above the ocean at sunset, cinematic lighting",
    "Vedic sci-fi solar temple with floating quantum energy orbs, Octane render"
  ];

  const stylesList = [
    'Vedic Cyberpunk',
    'Royal Heritage Cinema',
    'Cinematic Film',
    'Photoreal 8K',
    'Neo Cyberpunk',
    'Anime 4K Makoto',
    '3D Octane Render',
    'Modern Architecture'
  ];

  const aspectRatios: { label: AspectRatio; ratio: string }[] = [
    { label: '16:9', ratio: 'Landscape' },
    { label: '1:1', ratio: 'Square' },
    { label: '9:16', ratio: 'Portrait' },
    { label: '4:3', ratio: 'Classic' },
    { label: '21:9', ratio: 'Cinemascope' }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    const steps = [
      { p: 20, msg: "Allocating neural weights..." },
      { p: 45, msg: "Latent noise removal step 16/30..." },
      { p: 70, msg: "Synthesizing fine micro-geometry..." },
      { p: 90, msg: "Applying neural upscale filter..." },
      { p: 100, msg: "Synthesis ready!" }
    ];

    const seed = Math.floor(Math.random() * 90000000) + 10000000;
    const liveAiUrl = buildLiveAiImageUrl(prompt, style, aspectRatio, seed);

    // Only request a live render for images (videos use a stock clip)
    const liveImage = mediaType === 'image' ? requestLiveImage(liveAiUrl) : Promise.resolve(false);

    for (const step of steps) {
      setGenerationProgress(step.p);
      setStatusMessage(step.msg);
      await new Promise(r => setTimeout(r, 380));
    }

    if (mediaType === 'video') {
      setPreviewResult({
        url: 'https://assets.mixkit.co/videos/42998/42998-720.mp4',
        type: 'video',
        prompt,
        aspectRatio
      });
    } else {
      // Fall back to a style-matched sample if the live service is rate-limited
      const isLive = await liveImage;
      setPreviewResult({
        url: isLive ? liveAiUrl : pickStyleSample(style, seed),
        type: 'image',
        prompt,
        aspectRatio
      });
    }

    setIsGenerating(false);
  };

  return (
    <section id="generator-preview" className="py-20 bg-[#090b12] relative overflow-hidden border-t border-b border-white/10">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE PRODUCT SANDBOX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Experience the Generator in Real-Time
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Test the neural interface directly in your browser. Configure aspect ratios, styles, and prompt parameters.
          </p>
        </div>

        {/* Generator Interactive Box */}
        <div className="glass-panel-elevated rounded-3xl border border-white/15 p-6 lg:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls Column (5 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Media Type Toggle */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Output Format
                </label>
                <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-black/40 border border-white/10">
                  <button
                    onClick={() => setMediaType('image')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      mediaType === 'image'
                        ? 'bg-brand text-slate-950 font-bold shadow-glow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-4 h-4" />
                    <span>AI Image (8K)</span>
                  </button>
                  <button
                    onClick={() => setMediaType('video')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      mediaType === 'video'
                        ? 'bg-brand text-slate-950 font-bold shadow-glow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Film className="w-4 h-4" />
                    <span>AI Video (60fps)</span>
                  </button>
                </div>
              </div>

              {/* Prompt Textarea */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Prompt Idea
                  </label>
                  <button
                    onClick={() => {
                      const rand = promptSuggestions[Math.floor(Math.random() * promptSuggestions.length)];
                      setPrompt(rand);
                    }}
                    className="flex items-center gap-1 text-xs text-brand hover:text-cyan-300 transition-colors"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Random Idea</span>
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe anything you can imagine in vivid sensory detail..."
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/40 resize-none transition-all"
                />

                {/* Quick Chips */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {promptSuggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPrompt(s)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-colors truncate max-w-full text-left"
                    >
                      {s.slice(0, 38)}...
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Ratio Selector */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {aspectRatios.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setAspectRatio(item.label)}
                      className={`p-2 rounded-xl text-center border transition-all ${
                        aspectRatio === item.label
                          ? 'bg-brand/15 border-brand text-brand'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold">{item.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{item.ratio}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Style & Quality Dropdowns */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                    Style Preset
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-brand"
                  >
                    {stylesList.map((s) => (
                      <option key={s} value={s} className="bg-slate-900 text-white">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                    Render Quality
                  </label>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-brand"
                  >
                    <option value="Standard" className="bg-slate-900 text-white">Standard (Fast)</option>
                    <option value="HD" className="bg-slate-900 text-white">HD Enhanced</option>
                    <option value="Ultra 8K" className="bg-slate-900 text-white">Ultra 8K Studio</option>
                  </select>
                </div>
              </div>

              {/* Action Generate Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:flex-1"
                  isLoading={isGenerating}
                  icon={<Sparkles className="w-4 h-4" />}
                  onClick={handleGenerate}
                >
                  {isGenerating ? 'Synthesizing...' : `Generate ${mediaType === 'video' ? 'Video' : 'Image'}`}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => onLaunchStudio(mediaType, prompt)}
                >
                  Open in Studio
                </Button>
              </div>
            </div>

            {/* Right Live Preview Column (6 cols) */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-black/80 border border-white/15 shadow-2xl flex items-center justify-center">
                {/* Generation Loading State */}
                {isGenerating ? (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 p-6 text-center backdrop-blur-md">
                    <div className="relative w-16 h-16 mb-4">
                      <div className="absolute inset-0 rounded-full border-2 border-brand/20 border-t-brand animate-spin" />
                      <div className="absolute inset-2 rounded-full border-2 border-purple-500/20 border-b-purple-400 animate-spin" style={{ animationDirection: 'reverse' }} />
                      <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-brand" />
                    </div>

                    <h4 className="text-base font-semibold text-white">Creating your masterpiece...</h4>
                    <p className="text-xs text-brand font-mono mt-1">{statusMessage}</p>

                    {/* Progress Bar */}
                    <div className="w-64 h-2 bg-white/10 rounded-full mt-4 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brand to-cyan-400 transition-all duration-300"
                        style={{ width: `${generationProgress}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 mt-1">
                      {generationProgress}% Neural Synthesis
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Rendered Preview Output */}
                    {previewResult.type === 'video' ? (
                      <CustomVideoPlayer
                        src={previewResult.url}
                        poster="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=800&q=80"
                        autoPlay
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={previewResult.url}
                        alt="Generated Preview"
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    )}

                    {/* Overlay Badges */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-black/70 text-brand border border-brand/30 backdrop-blur-md">
                        {previewResult.type === 'video' ? '60 FPS SYNTHETIC VIDEO' : '8K NEURAL RENDER'}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                      <button
                        onClick={() => onLaunchStudio(previewResult.type, previewResult.prompt)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-black/90 text-white text-xs font-medium border border-white/20 backdrop-blur-md transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-brand" />
                        <span>Remix in Full Studio</span>
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Status bar underneath preview */}
              <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Aether v3.5 Tensor Model Active</span>
                </div>
                <div className="font-mono text-[11px]">
                  Estimated generation: 1.8s
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
