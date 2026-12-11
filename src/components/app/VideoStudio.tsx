import React, { useState } from 'react';
import { AspectRatio, GeneratedAsset, UserProfile } from '../../types';
import { promptEnhancer } from '../../services/promptEnhancer';
import { aiService } from '../../services/aiService';
import { Button } from '../common/Button';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { 
  Film, 
  Sparkles, 
  Wand2, 
  Upload, 
  Video, 
  Camera, 
  Sliders, 
  Zap, 
  Download, 
  RotateCw, 
  Layers, 
  Clock, 
  Image as ImageIcon,
  CheckCircle2,
  X
} from 'lucide-react';

interface VideoStudioProps {
  user: UserProfile;
  initialPrompt?: string;
  initialImageUrl?: string;
  onAssetGenerated: (asset: GeneratedAsset) => void;
  onOpenBilling: () => void;
  onInspect: (asset: GeneratedAsset) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const VideoStudio: React.FC<VideoStudioProps> = ({
  user,
  initialPrompt = '',
  initialImageUrl = '',
  onAssetGenerated,
  onOpenBilling,
  onInspect,
  onShowToast
}) => {
  const [mode, setMode] = useState<'text-to-video' | 'image-to-video'>(
    initialImageUrl ? 'image-to-video' : 'text-to-video'
  );
  const [prompt, setPrompt] = useState(
    initialPrompt || "Cinematic drone tracking shot through a rain-drenched Neo-Tokyo alleyway at midnight, flickering neon signs reflecting in puddles, 60fps photorealistic motion."
  );
  const [referenceImage, setReferenceImage] = useState<string>(initialImageUrl);
  const [cameraMotion, setCameraMotion] = useState('Pan Right');
  const [duration, setDuration] = useState<number>(8);
  const [motionStrength, setMotionStrength] = useState<number>(7);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState('1080p HD (60fps)');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [lastVideoAsset, setLastVideoAsset] = useState<GeneratedAsset | null>(null);

  const cameraMotions = [
    'Static Cam',
    'Orbit 360°',
    'Pan Right',
    'Pan Left',
    'Zoom In',
    'Zoom Out',
    'Crane Up'
  ];

  const handleEnhancePrompt = () => {
    const enhanced = promptEnhancer.enhance(prompt, 'Cinematic Film');
    setPrompt(enhanced);
    onShowToast("Video prompt enhanced with optical flow tokens!", "success");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setReferenceImage(reader.result as string);
        setMode('image-to-video');
        onShowToast("Reference image attached!", "info");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (user.credits < 5) {
      onShowToast("Insufficient credits. 5 credits required for video generation.", "error");
      onOpenBilling();
      return;
    }

    setIsGenerating(true);
    setProgressPercent(0);

    try {
      let asset: GeneratedAsset;
      if (mode === 'image-to-video' && referenceImage) {
        asset = await aiService.transformImageToVideo(
          referenceImage,
          prompt,
          cameraMotion,
          (p, msg) => {
            setProgressPercent(p);
            setProgressMessage(msg);
          }
        );
      } else {
        asset = await aiService.generateVideo({
          type: 'video',
          prompt,
          model: 'Aether Motion v2.1',
          aspectRatio,
          style: 'Cinematic Film',
          duration,
          motionStrength,
          cameraMotion
        }, (p, msg) => {
          setProgressPercent(p);
          setProgressMessage(msg);
        });
      }

      setLastVideoAsset(asset);
      onAssetGenerated(asset);
      onShowToast("Your video synthesis is complete!", "success");
    } catch (err: any) {
      onShowToast(err.message || "Video generation failed. Try again.", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!lastVideoAsset) return;
    aiService.downloadMedia(lastVideoAsset.url, `aether-video-${lastVideoAsset.id}.mp4`);
    onShowToast("Downloading 60fps MP4 video...", "success");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
      {/* Controls Panel (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="glass-panel-elevated rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-purple-400" />
              <h2 className="text-base font-bold text-white tracking-tight">AI Video Studio</h2>
            </div>
            <div className="flex items-center gap-1 text-xs text-purple-400 font-mono bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/20">
              <Zap className="w-3 h-3 fill-purple-400" />
              <span>Costs 5 Credits</span>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-black/40 border border-white/10">
            <button
              onClick={() => setMode('text-to-video')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${
                mode === 'text-to-video'
                  ? 'bg-purple-600 text-white font-bold shadow-glow-purple'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Text to Video</span>
            </button>
            <button
              onClick={() => setMode('image-to-video')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${
                mode === 'image-to-video'
                  ? 'bg-purple-600 text-white font-bold shadow-glow-purple'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Image to Video</span>
            </button>
          </div>

          {/* Reference Image Dropzone (if image-to-video) */}
          {mode === 'image-to-video' && (
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
                Reference Image
              </label>
              {referenceImage ? (
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
                  <img src={referenceImage} alt="Ref" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setReferenceImage('')}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-black text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 text-emerald-400 border border-emerald-500/30">
                    Source Keyframe Attached
                  </span>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center aspect-video rounded-xl border-2 border-dashed border-white/15 hover:border-purple-500/50 bg-white/[0.02] cursor-pointer p-4 transition-colors">
                  <Upload className="w-6 h-6 text-purple-400 mb-2" />
                  <span className="text-xs font-medium text-white">Click or drag image to animate</span>
                  <span className="text-[11px] text-slate-500 mt-1">Supports PNG, JPG, WebP</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>
          )}

          {/* Video Prompt Textarea */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Motion Description Prompt
              </label>
              <button
                onClick={handleEnhancePrompt}
                className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span className="font-semibold">Enhance</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe motion dynamics, lighting changes, camera trajectory..."
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all resize-none"
            />
          </div>

          {/* Camera Motion Trajectory */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
              Camera Motion Vector
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {cameraMotions.map((cam) => (
                <button
                  key={cam}
                  onClick={() => setCameraMotion(cam)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                    cameraMotion === cam
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 font-bold shadow-sm'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {cam}
                </button>
              ))}
            </div>
          </div>

          {/* Duration & Motion Strength */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
                Duration
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[4, 8, 16].map((sec) => (
                  <button
                    key={sec}
                    onClick={() => setDuration(sec)}
                    className={`py-2 rounded-xl text-xs font-mono font-medium border transition-all ${
                      duration === sec
                        ? 'bg-purple-600/20 border-purple-500 text-purple-300 font-bold'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-2 text-slate-300">
                <span className="font-semibold uppercase tracking-wider">Motion: {motionStrength}</span>
                <span className="text-slate-500 font-mono">1 - 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={motionStrength}
                onChange={(e) => setMotionStrength(Number(e.target.value))}
                className="w-full mt-2 accent-purple-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2">
              Aspect Ratio
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setAspectRatio(r)}
                  className={`py-2 rounded-xl text-xs font-mono border transition-all ${
                    aspectRatio === r
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 font-bold'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="pt-2">
            <Button
              variant="primary"
              size="xl"
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-glow-purple"
              isLoading={isGenerating}
              icon={<Sparkles className="w-5 h-5" />}
              onClick={handleGenerate}
            >
              {isGenerating ? 'Synthesizing 60fps Video...' : 'Generate AI Video (5 Credits)'}
            </Button>
          </div>
        </div>
      </div>

      {/* Video Viewport / Canvas (7 cols) */}
      <div className="lg:col-span-7">
        <div className="glass-panel-elevated rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl min-h-[580px] flex flex-col justify-between">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
              <span className="font-semibold text-white">Video Rendering Viewport</span>
            </div>
            <span className="font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
              60 FPS Optical Engine
            </span>
          </div>

          {/* Video Center Viewport */}
          <div className="my-auto py-4 flex items-center justify-center">
            {/* 1. Loading state */}
            {isGenerating && (
              <div className="w-full max-w-md p-8 rounded-2xl bg-black/60 border border-white/10 text-center backdrop-blur-md">
                <div className="relative w-20 h-20 mx-auto mb-5">
                  <div className="absolute inset-0 rounded-full border-2 border-purple-500/20 border-t-purple-400 animate-spin" />
                  <Film className="absolute inset-0 m-auto w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Synthesizing Temporal Motion...</h3>
                <p className="text-xs text-purple-300 font-mono mt-1.5">{progressMessage}</p>

                {/* Progress bar */}
                <div className="w-full h-2.5 bg-white/10 rounded-full mt-5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
                  <span>{progressPercent}% Complete</span>
                  <span>Frame Interpolation</span>
                </div>
              </div>
            )}

            {/* 2. Completed State with CustomVideoPlayer */}
            {!isGenerating && lastVideoAsset && (
              <div className="w-full space-y-4">
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10">
                  <CustomVideoPlayer
                    key={lastVideoAsset.id}
                    src={lastVideoAsset.url}
                    poster={lastVideoAsset.thumbnailUrl}
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Prompt Box */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-xs font-semibold text-slate-300 block mb-1">
                    Motion Trajectory &amp; Prompt
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    "{lastVideoAsset.prompt}"
                  </p>
                </div>
              </div>
            )}

            {/* 3. Empty State */}
            {!isGenerating && !lastVideoAsset && (
              <div className="text-center max-w-sm py-12 px-6">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-purple-400">
                  <Film className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">Your generated video will appear here</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Configure camera trajectory and prompt on the left, then click Generate to render full 60fps video.
                </p>
              </div>
            )}
          </div>

          {/* Action Toolbar on Completion */}
          {lastVideoAsset && !isGenerating && (
            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <Button
                variant="primary"
                size="sm"
                className="bg-purple-600 hover:bg-purple-500 text-white"
                icon={<Download className="w-4 h-4" />}
                onClick={handleDownload}
              >
                Download MP4 (60fps)
              </Button>
              <Button
                variant="ghost"
                size="sm"
                icon={<RotateCw className="w-3.5 h-3.5" />}
                onClick={handleGenerate}
              >
                Regenerate Video
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
