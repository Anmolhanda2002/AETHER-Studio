import React, { useState } from 'react';
import { Button } from '../common/Button';
import { CustomVideoPlayer } from '../player/CustomVideoPlayer';
import { 
  Sparkles, 
  ArrowRight, 
  Repeat, 
  Camera, 
  Sliders, 
  MoveRight, 
  Play, 
  UploadCloud,
  CheckCircle2
} from 'lucide-react';

interface ImageToVideoProps {
  onLaunchImageToVideo: () => void;
}

export const ImageToVideo: React.FC<ImageToVideoProps> = ({ onLaunchImageToVideo }) => {
  const [activeStage, setActiveStage] = useState<'image' | 'processing' | 'video'>('video');
  const [cameraMotion, setCameraMotion] = useState('Pan Right & Zoom');

  const stillImage = "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80";
  const animatedVideo = "https://assets.mixkit.co/videos/42998/42998-720.mp4";

  const cameraControls = [
    { name: 'Orbit 360°', desc: 'Subtle circular camera rotation around subject' },
    { name: 'Pan Right & Zoom', desc: 'Slow cinematic lateral push-in motion' },
    { name: 'Vertical Crane', desc: 'Dramatic ascending camera rise' },
    { name: 'Dynamic Drone', desc: 'High-speed swoop through scene geometry' }
  ];

  const handleSimulateTransform = () => {
    setActiveStage('processing');
    setTimeout(() => {
      setActiveStage('video');
    }, 1800);
  };

  return (
    <section id="image-to-video" className="py-24 bg-[#05070c] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[300px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-mono mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>IMAGE-TO-MOTION CONVERSION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Image → Motion
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Upload any still illustration, product photo, or AI render and watch our neural camera engine bring it into living 60fps cinematic movement.
          </p>
        </div>

        {/* Workflow Pipeline Diagram: 01 Image -> 02 Processing -> 03 Video */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Step 1: Still Image */}
          <div 
            onClick={() => setActiveStage('image')}
            className={`p-6 rounded-2xl glass-panel border transition-all cursor-pointer ${
              activeStage === 'image' ? 'border-brand/60 shadow-glow-sm' : 'border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-brand uppercase">Step 01</span>
              <span className="text-xs text-slate-400">Static Input</span>
            </div>
            <h4 className="text-base font-bold text-white mb-2">Upload Any Still Image</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Accepts 2D drawings, 3D renders, fashion stills, or real photography.
            </p>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-black border border-white/10">
              <img src={stillImage} alt="Still Image" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Step 2: AI Processing */}
          <div 
            onClick={handleSimulateTransform}
            className={`p-6 rounded-2xl glass-panel border transition-all cursor-pointer ${
              activeStage === 'processing' ? 'border-purple-500/60 shadow-glow-purple' : 'border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-purple-400 uppercase">Step 02</span>
              <span className="text-xs text-slate-400">Optical Flow</span>
            </div>
            <h4 className="text-base font-bold text-white mb-2">Neural Vector Synthesis</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Computes depth geometry, calculates 3D camera parallax, and infers fluid motion paths.
            </p>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-black/80 border border-white/10 flex flex-col items-center justify-center p-4 text-center">
              <div className="relative w-12 h-12 mb-3">
                <div className="absolute inset-0 rounded-full border-2 border-purple-500/20 border-t-purple-400 animate-spin" />
                <Sparkles className="absolute inset-0 m-auto w-5 h-5 text-purple-400" />
              </div>
              <span className="text-xs font-mono text-purple-300">Tracking 240,000 Depth Anchors</span>
            </div>
          </div>

          {/* Step 3: Living Video */}
          <div 
            onClick={() => setActiveStage('video')}
            className={`p-6 rounded-2xl glass-panel border transition-all cursor-pointer ${
              activeStage === 'video' ? 'border-emerald-500/60 shadow-glow-brand' : 'border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Step 03</span>
              <span className="text-xs text-slate-400">60fps Output</span>
            </div>
            <h4 className="text-base font-bold text-white mb-2">Cinematic Video Result</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              High-definition continuous MP4 video with natural motion physics and zero morphing.
            </p>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-black border border-white/10">
              <CustomVideoPlayer
                src={animatedVideo}
                poster={stillImage}
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Camera Controller Strip */}
        <div className="glass-panel-elevated rounded-2xl border border-white/15 p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-brand font-bold">
              Directable Motion Controls
            </span>
            <h3 className="text-lg font-bold text-white">Choose Your Virtual Camera Trajectory</h3>
            <p className="text-xs text-slate-400">
              Apply real-world Hollywood cinematography techniques to any static scene.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {cameraControls.map((c) => (
              <button
                key={c.name}
                onClick={() => setCameraMotion(c.name)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                  cameraMotion === c.name
                    ? 'bg-brand/20 border-brand text-brand shadow-glow-sm'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="md"
            icon={<Sparkles className="w-4 h-4" />}
            onClick={onLaunchImageToVideo}
            className="flex-shrink-0"
          >
            Try Image → Motion
          </Button>
        </div>
      </div>
    </section>
  );
};
