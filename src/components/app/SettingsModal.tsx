import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { storageService } from '../../services/storageService';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Key, Copy, Check, Terminal, RefreshCw, User, Sliders } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUserUpdated: (user: UserProfile) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  user,
  onUserUpdated,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'api' | 'preferences'>('api');
  const [copiedKey, setCopiedKey] = useState(false);
  const [apiKey, setApiKey] = useState(user.apiKey || 'aeth_live_84f90281b94726ef34a1');

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
    onShowToast("API key copied to clipboard", "success");
  };

  const handleRegenerateKey = () => {
    const newKey = `aeth_live_${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`;
    setApiKey(newKey);
    const updated = { ...user, apiKey: newKey };
    storageService.saveUser(updated);
    onUserUpdated(updated);
    onShowToast("New API key generated successfully", "success");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Studio Settings &amp; Developer API"
      subtitle="Configure generation defaults, authentication profile, and REST API access."
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Settings Navigation Tabs */}
        <div className="flex rounded-xl bg-black/40 p-1 border border-white/10">
          <button
            onClick={() => setActiveTab('api')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'api' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Developer API</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'profile' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile &amp; Plan</span>
          </button>
          <button
            onClick={() => setActiveTab('preferences')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'preferences' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Studio Defaults</span>
          </button>
        </div>

        {/* Tab 1: Developer API */}
        {activeTab === 'api' && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-1.5">
                Secret API Token
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={apiKey}
                  className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-brand select-all"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  icon={copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  onClick={handleCopyKey}
                >
                  {copiedKey ? 'Copied' : 'Copy'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={handleRegenerateKey}
                  title="Roll API Key"
                >
                  Roll
                </Button>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Use this token to authenticate programmatic requests to <code className="text-slate-300 font-mono">api.aetherstudio.ai/v1</code>.
              </p>
            </div>

            {/* Quick Curl Code Snippet */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span className="font-semibold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-brand" />
                  <span>cURL Request Example</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">POST /v1/images/generations</span>
              </div>
              <pre className="p-3.5 rounded-xl bg-black/70 border border-white/10 text-[11px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`curl https://api.aetherstudio.ai/v1/images/generations \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "aether-diffusion-v3.5",
    "prompt": "Cinematic sci-fi cityscape at dusk, 8k",
    "aspect_ratio": "16:9",
    "quality": "ultra"
  }'`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Profile */}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 rounded-2xl object-cover border border-white/20"
              />
              <div>
                <h4 className="text-sm font-bold text-white">{user.name}</h4>
                <p className="text-xs text-slate-400">{user.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-brand/20 text-brand text-[10px] font-mono font-bold">
                  {user.tier.toUpperCase()} TIER
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Display Name</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Account Email</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Studio Preferences */}
        {activeTab === 'preferences' && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Default Aspect Ratio</label>
              <select className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white">
                <option value="16:9">16:9 Landscape (Cinematic)</option>
                <option value="1:1">1:1 Square (Social)</option>
                <option value="9:16">9:16 Portrait (Mobile)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1">Generation Quality Tier</label>
              <select className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white">
                <option value="ultra">Ultra 8K Diffusion (High-res)</option>
                <option value="standard">Standard Fast (Lower latency)</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
