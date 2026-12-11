import React, { useState, useEffect } from 'react';
import { GeneratedAsset, PricingPlan, UserProfile } from './types';
import { storageService } from './services/storageService';

// Common Components
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { MediaViewerModal } from './components/common/MediaViewerModal';
import { ToastContainer, ToastMessage } from './components/common/Toast';

// Landing Page Components
import { Hero } from './components/landing/Hero';
import { GeneratorPreview } from './components/landing/GeneratorPreview';
import { ImageSection } from './components/landing/ImageSection';
import { VideoSection } from './components/landing/VideoSection';
import { ImageToVideo } from './components/landing/ImageToVideo';
import { ExploreGallery } from './components/landing/ExploreGallery';
import { HowItWorks } from './components/landing/HowItWorks';
import { FeaturesGrid } from './components/landing/FeaturesGrid';
import { PricingSection } from './components/landing/PricingSection';
import { Testimonials } from './components/landing/Testimonials';
import { FinalCTA } from './components/landing/FinalCTA';

// Studio / Dashboard Components
import { AppHeader } from './components/app/AppHeader';
import { AppSidebar } from './components/app/AppSidebar';
import { DashboardHome } from './components/app/DashboardHome';
import { ImageStudio } from './components/app/ImageStudio';
import { VideoStudio } from './components/app/VideoStudio';
import { HistoryView } from './components/app/HistoryView';
import { BillingModal } from './components/app/BillingModal';
import { SettingsModal } from './components/app/SettingsModal';
import { AuthModal } from './components/app/AuthModal';

export function App() {
  // Navigation State: 'landing' vs 'studio'
  const [currentView, setCurrentView] = useState<'landing' | 'studio'>('landing');
  const [studioSubView, setStudioSubView] = useState<string>('dashboard');

  // User & Data State (persisted via storageService)
  const [user, setUser] = useState<UserProfile>(storageService.getUser());
  const [history, setHistory] = useState<GeneratedAsset[]>(storageService.getHistory());
  const [favorites, setFavorites] = useState<string[]>(storageService.getFavorites());

  // Modals & Floating Overlays
  const [inspectedAsset, setInspectedAsset] = useState<GeneratedAsset | null>(null);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Studio Preload Parameters
  const [studioInitialPrompt, setStudioInitialPrompt] = useState<string>('');
  const [studioInitialImage, setStudioInitialImage] = useState<string>('');

  // Global Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Launch Studio helper
  const handleLaunchStudio = (
    mode?: 'image' | 'video' | 'image-to-video',
    initialPrompt?: string,
    initialImage?: string
  ) => {
    if (initialPrompt) setStudioInitialPrompt(initialPrompt);
    if (initialImage) setStudioInitialImage(initialImage);

    if (mode === 'video') {
      setStudioSubView('video-studio');
    } else if (mode === 'image-to-video') {
      setStudioSubView('image-to-video');
    } else {
      setStudioSubView('image-studio');
    }

    setCurrentView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Inspect Asset
  const handleInspectAsset = (asset: GeneratedAsset) => {
    setInspectedAsset(asset);
    setIsMediaModalOpen(true);
  };

  // Handle Remix from anywhere
  const handleRemix = (asset: GeneratedAsset) => {
    if (asset.type === 'video') {
      handleLaunchStudio('video', asset.prompt);
    } else {
      handleLaunchStudio('image', asset.prompt);
    }
    showToast(`Remixing: "${asset.title}"`, 'info');
  };

  // Handle Favorite toggle
  const handleToggleFavorite = (id: string) => {
    const isNowFav = storageService.toggleFavorite(id);
    setFavorites(storageService.getFavorites());
    showToast(isNowFav ? "Added to your favorites" : "Removed from favorites", "info");
  };

  // When new asset is generated
  const handleAssetGenerated = (asset: GeneratedAsset) => {
    setHistory(storageService.getHistory());
    setUser(storageService.getUser());
  };

  // Smooth scroll for landing nav
  const handleLandingNavigate = (sectionId: string) => {
    setCurrentView('landing');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  // Plan select
  const handleSelectPlan = (plan: PricingPlan) => {
    setIsBillingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 flex flex-col font-sans">
      {/* LANDING PAGE VIEW */}
      {currentView === 'landing' ? (
        <div className="flex-1 flex flex-col">
          <Navbar
            user={user}
            activeTab="landing"
            onNavigate={handleLandingNavigate}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenBilling={() => setIsBillingOpen(true)}
            onLaunchStudio={handleLaunchStudio}
          />

          <main className="flex-1">
            <Hero
              onLaunchStudio={handleLaunchStudio}
              onExplore={() => handleLandingNavigate('explore')}
            />

            <GeneratorPreview onLaunchStudio={handleLaunchStudio} />

            <ImageSection
              onInspect={handleInspectAsset}
              onRemix={handleRemix}
            />

            <VideoSection
              onInspect={handleInspectAsset}
              onRemix={handleRemix}
            />

            <ImageToVideo
              onLaunchImageToVideo={() => handleLaunchStudio('image-to-video')}
            />

            <ExploreGallery
              onInspect={handleInspectAsset}
              onRemix={handleRemix}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />

            <HowItWorks />

            <FeaturesGrid />

            <PricingSection
              currentPlan={user.tier.toLowerCase()}
              onSelectPlan={handleSelectPlan}
            />

            <Testimonials />

            <FinalCTA
              onStartCreating={() => handleLaunchStudio('image')}
              onExplore={() => handleLandingNavigate('explore')}
            />
          </main>

          <Footer
            onNavigate={handleLandingNavigate}
            onLaunchStudio={() => handleLaunchStudio()}
          />
        </div>
      ) : (
        /* APPLICATION / STUDIO DASHBOARD VIEW */
        <div className="flex min-h-screen">
          <AppSidebar
            currentView={studioSubView}
            onSelectView={(view) => {
              if (view === 'billing') {
                setIsBillingOpen(true);
              } else if (view === 'settings') {
                setIsSettingsOpen(true);
              } else {
                setStudioSubView(view);
              }
            }}
            onReturnToLanding={() => setCurrentView('landing')}
          />

          <div className="flex-1 flex flex-col min-w-0">
            <AppHeader
              user={user}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenBilling={() => setIsBillingOpen(true)}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onOpenAuth={() => setIsAuthOpen(true)}
              onReturnToLanding={() => setCurrentView('landing')}
            />

            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
              {studioSubView === 'dashboard' && (
                <DashboardHome
                  user={user}
                  history={history}
                  onSelectAction={(view, prompt) => {
                    if (prompt) setStudioInitialPrompt(prompt);
                    setStudioSubView(view);
                  }}
                  onInspect={handleInspectAsset}
                  onRemix={handleRemix}
                  onOpenBilling={() => setIsBillingOpen(true)}
                />
              )}

              {studioSubView === 'image-studio' && (
                <ImageStudio
                  user={user}
                  initialPrompt={studioInitialPrompt}
                  onAssetGenerated={handleAssetGenerated}
                  onBridgeToVideo={(imageUrl, prompt) => {
                    setStudioInitialImage(imageUrl);
                    setStudioInitialPrompt(prompt);
                    setStudioSubView('image-to-video');
                    showToast("Switched to Video Studio with source keyframe", "info");
                  }}
                  onOpenBilling={() => setIsBillingOpen(true)}
                  onInspect={handleInspectAsset}
                  onShowToast={showToast}
                />
              )}

              {(studioSubView === 'video-studio' || studioSubView === 'image-to-video') && (
                <VideoStudio
                  user={user}
                  initialPrompt={studioInitialPrompt}
                  initialImageUrl={studioInitialImage}
                  onAssetGenerated={handleAssetGenerated}
                  onOpenBilling={() => setIsBillingOpen(true)}
                  onInspect={handleInspectAsset}
                  onShowToast={showToast}
                />
              )}

              {studioSubView === 'explore-feed' && (
                <ExploreGallery
                  onInspect={handleInspectAsset}
                  onRemix={handleRemix}
                  onToggleFavorite={handleToggleFavorite}
                  favorites={favorites}
                />
              )}

              {(studioSubView === 'history' || studioSubView === 'favorites') && (
                <HistoryView
                  history={history}
                  favorites={favorites}
                  onInspect={handleInspectAsset}
                  onRemix={handleRemix}
                  onToggleFavorite={handleToggleFavorite}
                  onDelete={(id) => {
                    const updated = storageService.deleteFromHistory(id);
                    setHistory(updated);
                  }}
                  onClearAll={() => {
                    storageService.clearHistory();
                    setHistory([]);
                  }}
                  onLaunchCreate={() => setStudioSubView('image-studio')}
                  onShowToast={showToast}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <MediaViewerModal
        asset={inspectedAsset}
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onRemix={handleRemix}
        onToggleFavorite={handleToggleFavorite}
        isFavorited={inspectedAsset ? favorites.includes(inspectedAsset.id) : false}
      />

      <BillingModal
        isOpen={isBillingOpen}
        onClose={() => setIsBillingOpen(false)}
        user={user}
        onUserUpdated={(u) => setUser(u)}
        onShowToast={showToast}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={user}
        onUserUpdated={(u) => setUser(u)}
        onShowToast={showToast}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => setUser(u)}
        onShowToast={showToast}
      />

      {/* Toast Feedback Messages */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
