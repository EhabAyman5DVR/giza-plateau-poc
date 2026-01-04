
import React, { useState } from 'react';
import { Station, Artifact } from '../types';
import { ARTIFACTS } from '../constants';

interface StationDetailProps {
  station: Station;
  collectedArtifactIds: string[];
  onCollectArtifact: (id: string) => void;
  onBack: () => void;
  onEnterPhotoBooth: () => void;
  onEnterPanorama: () => void;
}

const StationDetail: React.FC<StationDetailProps> = ({ 
  station, 
  collectedArtifactIds,
  onCollectArtifact,
  onBack, 
  onEnterPhotoBooth, 
  onEnterPanorama 
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const stationArtifact = ARTIFACTS.find(a => a.stationId === station.id);
  const isArtifactCollected = stationArtifact && collectedArtifactIds.includes(stationArtifact.id);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      if (stationArtifact) {
        onCollectArtifact(stationArtifact.id);
      }
    }, 2000);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Stations
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div>
            <span className="text-[#d4af37] font-semibold tracking-widest text-sm uppercase">Active Station</span>
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mt-2">{station.name}</h2>
          </div>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-gray-300 leading-relaxed">{station.description}</p>
            <h3 className="text-xl font-cinzel font-bold text-[#d4af37] mt-8 mb-4">Historical Context</h3>
            <p className="text-gray-400 leading-relaxed">{station.history}</p>
          </div>

          {/* Artifact Discovery Section */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-cinzel text-lg font-bold text-white">Station Secrets</h4>
              {isArtifactCollected && <span className="text-green-500 font-bold text-xs uppercase tracking-widest">Found</span>}
            </div>
            
            {!isArtifactCollected ? (
              <div className="flex flex-col gap-4">
                <p className="text-sm text-gray-400">There are echoes of the past here. Scan the area to uncover ancient artifacts.</p>
                <button 
                  onClick={handleScan}
                  disabled={isScanning}
                  className="w-full py-3 border border-[#d4af37]/40 text-[#d4af37] font-bold rounded-lg hover:bg-[#d4af37]/10 transition-all flex items-center justify-center gap-2 relative overflow-hidden"
                >
                  {isScanning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
                      Decoding Lidar...
                      <div className="absolute inset-0 bg-[#d4af37]/10 animate-pulse"></div>
                    </>
                  ) : (
                    <>
                      <span>📡</span> Scan for Relics
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex gap-4 items-center animate-in slide-in-from-bottom-2 duration-500">
                <div className="w-16 h-16 bg-[#d4af37]/20 rounded-xl flex items-center justify-center text-3xl border border-[#d4af37]/30">
                  {stationArtifact?.icon}
                </div>
                <div>
                  <p className="font-bold text-white">{stationArtifact?.name}</p>
                  <p className="text-xs text-gray-400 italic">Discovered at {station.name}</p>
                  <button onClick={() => window.location.hash = 'inventory'} className="text-[#d4af37] text-xs font-bold mt-1 hover:underline">View in Collection</button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={onEnterPhotoBooth}
              className="flex-1 px-8 py-4 bg-[#d4af37] hover:bg-[#b8962d] text-[#0c0c0e] font-bold rounded-xl transition-all flex items-center justify-center gap-3 group"
            >
              <span className="text-xl">📸</span>
              Legacy Photo Booth
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button 
              onClick={onEnterPanorama}
              className="flex-1 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl transition-all flex items-center justify-center gap-3 group"
            >
              <span className="text-xl">👁️</span>
              Explore Panorama
            </button>
          </div>
        </div>

        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black">
          <img 
            src={station.image} 
            alt={station.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 text-white font-cinzel text-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              Live Augmented View
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationDetail;
