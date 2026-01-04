
import React from 'react';
import { ARTIFACTS, STATIONS } from '../constants';

interface ArtifactInventoryProps {
  collectedIds: string[];
  onBack: () => void;
}

const ArtifactInventory: React.FC<ArtifactInventoryProps> = ({ collectedIds, onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-4xl font-cinzel font-bold text-white">Your Collection</h2>
          <p className="text-gray-400 mt-2">Relics recovered from the sands of the Giza Plateau.</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-cinzel font-bold gradient-gold">{collectedIds.length} / 4</p>
          <p className="text-[10px] uppercase tracking-widest text-gray-500">Ancient Artifacts Found</p>
        </div>
      </div>

      {collectedIds.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <span className="text-6xl block mb-6 opacity-30">🏺</span>
          <h3 className="text-xl font-bold text-white mb-2">The sands remain silent.</h3>
          <p className="text-gray-500 max-w-xs mx-auto">Explore different stations on the plateau and use your Lidar scanner to find hidden artifacts.</p>
          <button 
            onClick={onBack}
            className="mt-8 px-8 py-3 bg-[#d4af37] text-[#0c0c0e] font-bold rounded-full hover:scale-105 transition-transform"
          >
            Start Exploring
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTIFACTS.map((artifact) => {
            const isCollected = collectedIds.includes(artifact.id);
            const station = STATIONS.find(s => s.id === artifact.stationId);
            
            return (
              <div 
                key={artifact.id}
                className={`p-6 rounded-2xl border transition-all duration-500 ${
                  isCollected 
                    ? 'bg-gradient-to-br from-white/10 to-transparent border-white/20' 
                    : 'bg-black/40 border-white/5 opacity-50 grayscale select-none'
                }`}
              >
                <div className="flex gap-6">
                  <div className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl shadow-inner ${
                    isCollected ? 'bg-[#d4af37]/20 border border-[#d4af37]/30' : 'bg-white/5 border border-white/10'
                  }`}>
                    {isCollected ? artifact.icon : '?'}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-cinzel text-xl font-bold ${isCollected ? 'text-white' : 'text-gray-600'}`}>
                      {isCollected ? artifact.name : 'Unknown Relic'}
                    </h3>
                    <p className="text-xs text-[#d4af37] font-semibold tracking-widest uppercase">
                      {station?.name}
                    </p>
                    
                    {isCollected && (
                      <div className="mt-4 space-y-3 animate-in fade-in duration-1000">
                        <p className="text-sm text-gray-300 leading-relaxed">{artifact.description}</p>
                        <div className="bg-black/30 p-3 rounded-lg border border-white/5">
                          <h4 className="text-[10px] font-bold text-[#d4af37] uppercase mb-1 tracking-tighter">Historical Significance</h4>
                          <p className="text-xs text-gray-400 italic leading-snug">{artifact.significance}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {collectedIds.length > 0 && (
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-500 mb-6">Discovery achievements are saved to your Legacy Profile.</p>
          <button onClick={onBack} className="text-[#d4af37] hover:underline font-bold">Return to Giza Map</button>
        </div>
      )}
    </div>
  );
};

export default ArtifactInventory;
