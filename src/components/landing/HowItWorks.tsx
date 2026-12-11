import React from 'react';
import { PenTool, Cpu, Download, ArrowRight, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Describe',
      subtitle: 'Prompt & Direct',
      description: 'Write what you want to create in natural language. Choose visual style, camera trajectory, aspect ratio, and lighting physics.',
      icon: <PenTool className="w-6 h-6 text-brand" />,
      accent: 'from-brand/20 to-cyan-500/5',
      border: 'border-brand/30'
    },
    {
      step: '02',
      title: 'Generate',
      subtitle: 'Neural Synthesis',
      description: 'Our proprietary Aether Diffusion and Temporal Video engines synthesize your concept into 8K photorealism or 60fps video in seconds.',
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      accent: 'from-purple-500/20 to-indigo-500/5',
      border: 'border-purple-500/30'
    },
    {
      step: '03',
      title: 'Create & Export',
      subtitle: 'Remix & Scale',
      description: 'Upscale to 4K/8K, animate stills to video, remix camera angles, or export lossless PNG and MP4 with commercial license.',
      icon: <Download className="w-6 h-6 text-emerald-400" />,
      accent: 'from-emerald-500/20 to-teal-500/5',
      border: 'border-emerald-500/30'
    }
  ];

  return (
    <section className="py-24 bg-[#080a11] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand" />
            <span>SIMPLE THREE-STEP WORKFLOW</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            From Thought to Reality in Seconds
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            No complex 3D modeling or video editing timelines required. Create studio-grade assets effortlessly.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className={`relative p-8 rounded-3xl glass-panel-elevated border ${item.border} shadow-card group hover:translate-y-[-4px] transition-all duration-300`}
            >
              {/* Card background subtle gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${item.accent} rounded-3xl opacity-40 pointer-events-none`} />

              {/* Number and Icon */}
              <div className="flex items-center justify-between mb-6 relative z-10">
                <span className="text-4xl font-extrabold font-mono text-white/20 group-hover:text-white/40 transition-colors">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-center shadow-inner">
                  {item.icon}
                </div>
              </div>

              {/* Text info */}
              <div className="relative z-10 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  {item.subtitle}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2">
                  {item.description}
                </p>
              </div>

              {/* Progress connector indicator */}
              {index < 2 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-20 text-slate-600">
                  <ArrowRight className="w-5 h-5 text-slate-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
