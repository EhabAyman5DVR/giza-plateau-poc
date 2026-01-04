
import React, { useState, useEffect } from 'react';
import { STATIONS } from './constants';
import { Station, AppView, StationID } from './types';
import Home from './components/Home';
import StationDetail from './components/StationDetail';
import PhotoBooth from './components/PhotoBooth';
import PanoramaView from './components/PanoramaView';
import ArtifactInventory from './components/ArtifactInventory';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [collectedArtifactIds, setCollectedArtifactIds] = useState<string[]>([]);

  // Load collection from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('giza_artifacts');
    if (saved) {
      try {
        setCollectedArtifactIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load collection", e);
      }
    }
  }, []);

  const collectArtifact = (artifactId: string) => {
    if (!collectedArtifactIds.includes(artifactId)) {
      const newCollection = [...collectedArtifactIds, artifactId];
      setCollectedArtifactIds(newCollection);
      localStorage.setItem('giza_artifacts', JSON.stringify(newCollection));
    }
  };

  const navigateToStation = (station: Station) => {
    setSelectedStation(station);
    setCurrentView('station');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPhotoBooth = () => {
    setCurrentView('photo-booth');
  };

  const navigateToPanorama = () => {
    setCurrentView('panorama');
  };

  const navigateToInventory = () => {
    setCurrentView('inventory');
  };

  const navigateHome = () => {
    setCurrentView('home');
    setSelectedStation(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0c0c0e]/80 backdrop-blur-md border-b border-[#d4af37]/20 px-6 py-4 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={navigateHome}
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-[#d4af37] to-[#f9d976] rounded-sm transform rotate-45 flex items-center justify-center">
            <span className="text-[#0c0c0e] font-bold -rotate-45 font-cinzel text-xs">AR</span>
          </div>
          <h1 className="font-cinzel text-xl font-bold gradient-gold tracking-widest hidden sm:block">
            GIZA LEGACY
          </h1>
        </div>
        
        <nav className="flex gap-4 items-center">
          <button 
            onClick={navigateToInventory}
            className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-full transition-all border ${currentView === 'inventory' ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]' : 'border-white/10 text-gray-400 hover:text-white hover:border-white/20'}`}
          >
            <span className="text-base">📦</span>
            <span className="hidden sm:inline">Collection</span>
            <span className="bg-[#d4af37] text-[#0c0c0e] text-[10px] font-bold px-1.5 rounded-full">
              {collectedArtifactIds.length}
            </span>
          </button>
          <button 
            onClick={navigateHome}
            className={`text-sm px-3 py-1 rounded transition-colors ${currentView === 'home' ? 'text-[#d4af37]' : 'text-gray-400 hover:text-white'}`}
          >
            Stations
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-24 pb-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {currentView === 'home' && (
          <Home onStationSelect={navigateToStation} collectionCount={collectedArtifactIds.length} />
        )}

        {currentView === 'inventory' && (
          <ArtifactInventory 
            collectedIds={collectedArtifactIds} 
            onBack={navigateHome} 
          />
        )}

        {currentView === 'station' && selectedStation && (
          <StationDetail 
            station={selectedStation} 
            collectedArtifactIds={collectedArtifactIds}
            onCollectArtifact={collectArtifact}
            onBack={navigateHome}
            onEnterPhotoBooth={navigateToPhotoBooth}
            onEnterPanorama={navigateToPanorama}
          />
        )}

        {currentView === 'photo-booth' && selectedStation && (
          <PhotoBooth 
            station={selectedStation} 
            onBack={() => setCurrentView('station')}
          />
        )}

        {currentView === 'panorama' && selectedStation && (
          <PanoramaView 
            station={selectedStation} 
            onBack={() => setCurrentView('station')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/5 text-center text-xs text-gray-500">
        <p>&copy; 2024 Giza Plateau Mobile App. Artifact Data courtesy of the Giza Project at Harvard University.</p>
        <p className="mt-1">Collected {collectedArtifactIds.length} of 4 Relics of the Old Kingdom.</p>
      </footer>
    </div>
  );
};

export default App;
