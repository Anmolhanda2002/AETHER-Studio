import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile, PricingPlan } from '../../types';
import { storageService } from '../../services/storageService';
import { PRICING_PLANS } from '../../data/plans';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Zap, Check, ShieldCheck, Sparkles, CreditCard } from 'lucide-react';

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUserUpdated: (user: UserProfile) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const BillingModal: React.FC<BillingModalProps> = ({
  isOpen,
  onClose,
  user,
  onUserUpdated,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<'packs' | 'plans'>('packs');

  const creditPacks = [
    { id: 'pack-500', name: 'Starter Pack', credits: 500, price: 9, popular: false },
    { id: 'pack-1500', name: 'Creator Pack', credits: 1500, price: 24, popular: true },
    { id: 'pack-5000', name: 'Studio Pack', credits: 5000, price: 59, popular: false }
  ];

  const handleBuyPack = (pack: typeof creditPacks[0]) => {
    const updated = storageService.addCredits(pack.credits);
    onUserUpdated(updated);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}
    onShowToast(`Successfully recharged +${pack.credits.toLocaleString()} credits!`, 'success');
    onClose();
  };

  const handleUpgradePlan = (plan: PricingPlan) => {
    const tierMap: Record<string, UserProfile['tier']> = {
      free: 'Free',
      creator: 'Creator',
      pro: 'Pro',
      enterprise: 'Enterprise'
    };
    const tier = tierMap[plan.id] || 'Creator';
    const updated = storageService.updateUserPlan(tier, plan.creditsPerMonth);
    onUserUpdated(updated);
    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch {}
    onShowToast(`Upgraded to ${plan.name}! +${plan.creditsPerMonth} credits added.`, 'success');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Credits & Billing Management"
      subtitle="Recharge instant generation credits or manage your subscription tier."
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Current status pill */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-brand/10 to-purple-500/10 border border-brand/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand/20 text-brand flex items-center justify-center font-bold">
              <Zap className="w-5 h-5 fill-brand" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-slate-400">Current Plan &amp; Balance</div>
              <div className="text-base font-bold text-white">
                {user.tier} Plan · <span className="text-brand font-mono">{user.credits}</span> Credits Remaining
              </div>
            </div>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            Active
          </span>
        </div>

        {/* Tabs */}
        <div className="flex rounded-xl bg-black/40 p-1 border border-white/10">
          <button
            onClick={() => setActiveTab('packs')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'packs' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Instant Credit Packs
          </button>
          <button
            onClick={() => setActiveTab('plans')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'plans' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Subscription Tiers
          </button>
        </div>

        {/* Tab 1: Credit Packs */}
        {activeTab === 'packs' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {creditPacks.map((pack) => (
              <div
                key={pack.id}
                className={`p-4 rounded-2xl glass-panel border flex flex-col justify-between transition-all ${
                  pack.popular
                    ? 'border-brand/50 shadow-glow-sm bg-brand/[0.04]'
                    : 'border-white/10'
                }`}
              >
                <div>
                  {pack.popular && (
                    <span className="text-[10px] font-mono font-bold uppercase text-brand mb-1 block">
                      Best Value
                    </span>
                  )}
                  <h4 className="text-sm font-bold text-white">{pack.name}</h4>
                  <div className="my-3">
                    <span className="text-2xl font-extrabold text-white">${pack.price}</span>
                    <span className="text-xs text-slate-400 ml-1">one-time</span>
                  </div>
                  <div className="text-xs text-slate-300 font-mono flex items-center gap-1.5 mb-4">
                    <Zap className="w-3.5 h-3.5 text-brand" />
                    <span>+{pack.credits.toLocaleString()} credits</span>
                  </div>
                </div>

                <Button
                  variant={pack.popular ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => handleBuyPack(pack)}
                >
                  Buy Pack
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Subscription Tiers */}
        {activeTab === 'plans' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
            {PRICING_PLANS.slice(1).map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-white">{plan.name}</h4>
                    <span className="text-xs font-mono font-bold text-brand">${plan.priceMonthly}/mo</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{plan.tagline}</p>
                  <div className="space-y-1.5 mb-4">
                    {plan.features.slice(0, 4).map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-brand flex-shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleUpgradePlan(plan)}
                >
                  Switch to {plan.name}
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Commercial notice */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-2.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>All credit packs and plans include commercial usage rights and secure Stripe billing emulation.</span>
        </div>
      </div>
    </Modal>
  );
};
