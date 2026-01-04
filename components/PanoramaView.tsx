
import React, { useState } from 'react';
import { Station } from '../types';

interface PanoramaViewProps {
  station: Station;
  onBack: () => void;
}

const PanoramaView: React.FC<PanoramaViewProps> = ({ station, onBack }) => {
  const [offset, setOffset] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const width = window.innerWidth;
    const x = e.clientX;
    const percentage = (x / width) - 0.5;
    setOffset(percentage * 30); // 30% movement
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const width = window.innerWidth;
    const x = e.touches[0].clientX;
    const percentage = (x / width) - 0.5;
    setOffset(percentage * 30);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black">
      {/* HUD Overlays */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
        <button 
          onClick={onBack}
          className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-lg text-white font-bold flex items-center gap-2 hover:bg-black/60 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Exit Panorama
        </button>

        <div className="bg-black/40 backdrop-blur-md border border-[#d4af37]/20 rounded-lg p-4 text-right max-w-xs">
          <h2 className="font-cinzel text-lg font-bold text-[#d4af37]">{station.name}</h2>
          <p className="text-xs text-gray-400 mt-1">Drag or tilt to explore the 360° perspective. Discover hidden alignment secrets of the Old Kingdom.</p>
        </div>
      </div>

      {/* Compass HUD */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4">
        <div className="w-48 h-12 border border-white/20 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center overflow-hidden">
          <div 
            className="flex gap-8 text-[10px] font-bold tracking-widest text-gray-400 transition-transform duration-300"
            style={{ transform: `translateX(${offset * 4}px)` }}
          >
            <span>W</span>
            <span>NW</span>
            <span className="text-[#d4af37]">N</span>
            <span>NE</span>
            <span>E</span>
            <span>SE</span>
            <span className="text-red-500">S</span>
            <span>SW</span>
            <span>W</span>
          </div>
        </div>
        <p className="text-white/40 text-[10px] uppercase tracking-tighter">True North Calibration Active</p>
      </div>

      {/* Immersive View */}
      <div 
        className="relative w-[140vw] h-full transition-transform duration-500 ease-out flex items-center justify-center"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        style={{ 
          transform: `translateX(${-offset}%)`,
          left: '-20vw'
        }}
      >
        <img 
          src={station.panoramaUrl} 
          alt="Panorama" 
          className="w-full h-full object-cover scale-110"
        />
        
        {/* Hotspots */}
        <div className="absolute left-[30%] top-[40%] group cursor-pointer">
          <div className="w-4 h-4 bg-[#d4af37] rounded-full animate-ping absolute inset-0"></div>
          <div className="w-4 h-4 bg-[#d4af37] rounded-full relative z-10 border-2 border-white shadow-lg shadow-black"></div>
          <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/80 backdrop-blur p-3 rounded-lg border border-[#d4af37]/30 text-xs">
            <p className="font-bold text-[#d4af37]">Original Limestone Casing</p>
            <p className="text-gray-300 mt-1">Gleaming white Tura limestone once covered the entirety.</p>
          </div>
        </div>

        <div className="absolute left-[65%] top-[55%] group cursor-pointer">
          <div className="w-4 h-4 bg-[#d4af37] rounded-full animate-ping absolute inset-0"></div>
          <div className="w-4 h-4 bg-[#d4af37] rounded-full relative z-10 border-2 border-white shadow-lg shadow-black"></div>
          <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/80 backdrop-blur p-3 rounded-lg border border-[#d4af37]/30 text-xs">
            <p className="font-bold text-[#d4af37]">Causeway Entrance</p>
            <p className="text-gray-300 mt-1">Connecting the Mortuary temple to the Valley temple.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanoramaView;
