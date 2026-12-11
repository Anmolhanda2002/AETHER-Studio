import React, { useState } from 'react';
import { PRICING_PLANS } from '../../data/plans';
import { PricingPlan } from '../../types';
import { Button } from '../common/Button';
import { Check, Sparkles, Zap, ShieldCheck, HelpCircle } from 'lucide-react';

interface PricingSectionProps {
  currentPlan?: string;
  onSelectPlan: (plan: PricingPlan, isAnnual: boolean) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currentPlan = 'creator',
  onSelectPlan
}) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-[#080a11] relative overflow-hidden border-t border-white/10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-brand/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>TRANSPARENT SAAS PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Simple Plans for Every Ambition
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Scale from personal creative exploration to enterprise-level studio production. No hidden charges.
          </p>

          {/* Billing Switcher Toggle */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-black/60 border border-white/10">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                !isAnnual
                  ? 'bg-white/20 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                isAnnual
                  ? 'bg-brand text-slate-950 font-bold shadow-glow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-mono ${
                isAnnual ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-brand/20 text-brand'
              }`}>
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'glass-panel-elevated border-2 border-brand/60 shadow-glow-brand translate-y-[-6px]'
                    : 'glass-panel border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Popular Pill */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand text-slate-950 text-[11px] font-bold tracking-wider uppercase font-mono shadow-md">
                    {plan.badge || 'Most Popular'}
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white tracking-tight">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{plan.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="py-4 border-t border-b border-white/10 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
                        ${price}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {price === 0 ? '/ forever' : '/ month'}
                      </span>
                    </div>
                    {isAnnual && price > 0 && (
                      <span className="text-[11px] text-brand block mt-1">
                        Billed annually (${price * 12}/yr)
                      </span>
                    )}
                  </div>

                  {/* Quota Highlights */}
                  <div className="space-y-2 mb-6 text-xs bg-black/30 p-3.5 rounded-xl border border-white/5">
                    <div className="flex justify-between text-slate-300">
                      <span>Monthly Credits:</span>
                      <strong className="text-white font-mono">{plan.creditsPerMonth.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Max Resolution:</span>
                      <strong className="text-brand font-mono">{plan.resolution}</strong>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Commercial License:</span>
                      <strong className={plan.commercialLicense ? 'text-emerald-400' : 'text-slate-500'}>
                        {plan.commercialLicense ? 'Yes' : 'Personal Only'}
                      </strong>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 mb-8">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                      Included Capabilities
                    </span>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Action CTA */}
                <div>
                  <Button
                    variant={isPopular ? 'primary' : 'secondary'}
                    size="md"
                    className="w-full"
                    onClick={() => onSelectPlan(plan, isAnnual)}
                  >
                    {plan.id === 'free' ? 'Get Started Free' : `Upgrade to ${plan.name}`}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Bottom Strip */}
        <div className="mt-12 p-6 rounded-2xl glass-panel border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Need Custom Fine-Tuning or High-Volume API?</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                We train custom LoRA models on your studio's IP with private dedicated GPU instances and zero-data retention.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="md"
            className="flex-shrink-0"
            onClick={() => onSelectPlan(PRICING_PLANS[3], isAnnual)}
          >
            Talk to Enterprise AI Team
          </Button>
        </div>
      </div>
    </section>
  );
};
