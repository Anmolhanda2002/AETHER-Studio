import React, { useState } from 'react';
import { GeneratedAsset } from '../../types';
import { Button } from '../common/Button';
import { aiService } from '../../services/aiService';
import { 
  History, 
  Search, 
  Trash2, 
  Download, 
  Sparkles, 
  Film, 
  Image as ImageIcon, 
  Heart, 
  Eye, 
  Clock 
} from 'lucide-react';

interface HistoryViewProps {
  history: GeneratedAsset[];
  favorites: string[];
  onInspect: (asset: GeneratedAsset) => void;
  onRemix: (asset: GeneratedAsset) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onLaunchCreate: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  favorites,
  onInspect,
  onRemix,
  onToggleFavorite,
  onDelete,
  onClearAll,
  onLaunchCreate,
  onShowToast
}) => {
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video' | 'favorites'>('all');
  const [search, setSearch] = useState('');

  const filtered = history.filter(item => {
    if (filterType === 'image' && item.type !== 'image') return false;
    if (filterType === 'video' && item.type !== 'video') return false;
    if (filterType === 'favorites' && !favorites.includes(item.id)) return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.model.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleDownload = (e: React.MouseEvent, asset: GeneratedAsset) => {
    e.stopPropagation();
    const ext = asset.type === 'video' ? 'mp4' : 'png';
    aiService.downloadMedia(asset.url, `aether-${asset.id}.${ext}`);
    onShowToast(`Downloading ${asset.title}...`, 'success');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <History className="w-5 h-5 text-brand" />
            <span>Generation History &amp; Assets</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Browse, search, remix, and export all assets generated on your account.
          </p>
        </div>

        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-red-400 hover:text-red-300"
            icon={<Trash2 className="w-3.5 h-3.5" />}
            onClick={() => {
              if (confirm("Are you sure you want to clear your local generation history?")) {
                onClearAll();
                onShowToast("History cleared", "info");
              }
            }}
          >
            Clear History
          </Button>
        )}
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl glass-panel-elevated border border-white/10">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search within your history..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              filterType === 'all' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({history.length})
          </button>
          <button
            onClick={() => setFilterType('image')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              filterType === 'image' ? 'bg-brand text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3 h-3" />
            <span>Images</span>
          </button>
          <button
            onClick={() => setFilterType('video')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              filterType === 'video' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Film className="w-3 h-3" />
            <span>Videos</span>
          </button>
          <button
            onClick={() => setFilterType('favorites')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              filterType === 'favorites' ? 'bg-pink-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Heart className="w-3 h-3" />
            <span>Saved</span>
          </button>
        </div>
      </div>

      {/* Grid of Generations */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => {
            const isFav = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onInspect(item)}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-brand/40 transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={item.thumbnailUrl || item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Type Badge */}
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/70 text-brand border border-white/10 backdrop-blur-md">
                    {item.type.toUpperCase()}
                  </span>

                  {/* Actions overlay */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className={`p-1.5 rounded-lg backdrop-blur-md transition-colors ${
                        isFav ? 'bg-pink-500 text-white' : 'bg-black/60 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(item.id);
                        onShowToast("Removed from history", "info");
                      }}
                      className="p-1.5 rounded-lg bg-black/60 hover:bg-red-500/80 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info & Bottom Bar */}
                <div className="p-3.5 bg-black/30 border-t border-white/5 space-y-2">
                  <h4 className="text-xs font-semibold text-white truncate">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    "{item.prompt}"
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-white/5 text-[11px]">
                    <span className="text-slate-500 font-mono">{item.createdAt}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleDownload(e, item)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemix(item);
                        }}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg bg-brand/10 hover:bg-brand/20 text-brand text-[10px] font-semibold transition-colors"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Remix</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 p-8 rounded-3xl glass-panel border border-white/10">
          <History className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No creations found in history</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6">
            Try resetting your search filter or generate your first AI masterpiece in the creative studio.
          </p>
          <Button variant="primary" size="md" onClick={onLaunchCreate}>
            Launch Studio Now
          </Button>
        </div>
      )}
    </div>
  );
};
