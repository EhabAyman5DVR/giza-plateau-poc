
import React from 'react';
import { STATIONS } from '../constants';
import { Station } from '../types';

interface HomeProps {
  onStationSelect: (station: Station) => void;
  collectionCount: number;
}

const Home: React.FC<HomeProps> = ({ onStationSelect, collectionCount }) => {
  return (
    <div className="space-y-12 py-8">
      <section className="text-center space-y-4 max-w-3xl mx-auto animate-in fade-in slide-in-from-top-4 duration-700">
        <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white tracking-tight">
          Witness the <span className="gradient-gold">Golden Age</span>
        </h2>
        <p className="text-gray-400 text-lg">
          Select a station on the Giza Plateau to begin your immersive journey through time.
        </p>
        <div className="inline-flex items-center gap-3 bg-[#d4af37]/10 border border-[#d4af37]/20 px-4 py-2 rounded-full mt-4">
          <span className="text-[#d4af37]">🏺</span>
          <span className="text-sm font-semibold text-[#d4af37]">
            Relics Discovered: {collectionCount} / 4
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATIONS.map((station, index) => (
          <div 
            key={station.id}
            onClick={() => onStationSelect(station)}
            className="group relative overflow-hidden rounded-xl cursor-pointer bg-[#1a1a1d] border border-white/10 hover:border-[#d4af37]/80 transition-all duration-300 shadow-xl hover:shadow-[#d4af37]/10 animate-in fade-in zoom-in duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Fallback pattern for better visibility during loading */}
            <div className="absolute inset-0 bg-[#2d2d30] opacity-30 pointer-events-none"></div>
            
            <div className="aspect-[4/5] overflow-hidden bg-[#0c0c0e]">
              <img 
                src={station.image} 
                alt={station.name}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6">
              <h3 className="font-cinzel text-xl font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">{station.name}</h3>
              <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">{station.description}</p>
              
              <div className="mt-4 flex items-center gap-2 text-[#d4af37] text-sm font-semibold translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                Start Experience 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
            
            {/* Top Badge for discovered artifacts */}
            <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-[#d4af37]/50 blur-sm group-hover:bg-[#d4af37] transition-all"></div>
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-r from-[#d4af37]/10 via-[#d4af37]/5 to-transparent border border-[#d4af37]/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="space-y-2 relative z-10">
          <h4 className="text-xl font-cinzel font-bold text-white">Legacy Pass</h4>
          <p className="text-gray-400 max-w-md">Get full access to all stations, 4K AR renders, and offline exploration for your entire Giza tour.</p>
        </div>
        <button className="px-8 py-3 bg-[#d4af37] hover:bg-[#b8962d] text-[#0c0c0e] font-bold rounded-lg transition-all shadow-lg shadow-[#d4af37]/20 whitespace-nowrap relative z-10 active:scale-95">
          Upgrade for $9.99
        </button>
      </section>
    </div>
  );
};

export default Home;
