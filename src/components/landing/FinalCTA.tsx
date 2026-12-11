import React from 'react';
import { Button } from '../common/Button';
import { Sparkles, Compass, Zap } from 'lucide-react';

interface FinalCTAProps {
  onStartCreating: () => void;
  onExplore: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartCreating, onExplore }) => {
  return (
    <section className="py-28 relative overflow-hidden bg-[#070910] border-t border-white/10">
      {/* Background artwork with heavy gradient masking */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1800&q=80"
          alt="Creative artwork"
          className="w-full h-full object-cover opacity-25 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-[#070910]/80 to-[#070910]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand/10 blur-[130px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-brand text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>START CREATING IN SECONDS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
          Your next idea starts here.
        </h2>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal">
          Turn a simple prompt into something worth seeing. Join over 120,000 creators generating next-generation synthetic imagery and video.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            variant="primary"
            size="xl"
            icon={<Sparkles className="w-5 h-5" />}
            onClick={onStartCreating}
            className="w-full sm:w-auto"
          >
            Start Creating Free
          </Button>
          <Button
            variant="secondary"
            size="xl"
            icon={<Compass className="w-4 h-4" />}
            onClick={onExplore}
            className="w-full sm:w-auto"
          >
            Explore AI Creations
          </Button>
        </div>

        <div className="flex items-center justify-center gap-6 text-xs text-slate-400 pt-2 font-mono">
          <span>✓ 100 Free Credits</span>
          <span>✓ No Credit Card Required</span>
          <span>✓ Instant Generation</span>
        </div>
      </div>
    </section>
  );
};
