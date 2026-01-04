
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Station, BuilderRole, Scenario } from '../types';
import { BUILDER_ROLES, SCENARIOS } from '../constants';
import { transformToBuilder } from '../services/geminiService';

interface PhotoBoothProps {
  station: Station;
  onBack: () => void;
}

const PhotoBooth: React.FC<PhotoBoothProps> = ({ station, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<BuilderRole>(BUILDER_ROLES[0]);
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 1280, height: 720 } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError("Unable to access camera. Please ensure you've granted permissions.");
      console.error(err);
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
      }
    }
  };

  const handleTransform = async () => {
    if (!capturedImage) return;
    
    setIsProcessing(true);
    setError(null);
    
    const result = await transformToBuilder(
      capturedImage, 
      selectedRole.promptSuffix, 
      station.name,
      selectedScenario.prompt
    );
    
    if (result === "BLOCKED") {
      setError("The AI safety filters prevented this generation. Try changing your pose or role.");
      setTransformedImage(null);
    } else if (result) {
      setTransformedImage(result);
    } else {
      setError("Something went wrong during the transformation. Please try again.");
    }
    setIsProcessing(false);
  };

  const reset = () => {
    setCapturedImage(null);
    setTransformedImage(null);
    setError(null);
    startCamera();
  };

  return (
    <div className="flex flex-col gap-8 pb-20 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <div className="text-right">
          <h2 className="text-2xl font-cinzel font-bold text-white">Legacy Photo Booth</h2>
          <p className="text-[#d4af37] text-sm">{station.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Viewport */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl ring-1 ring-white/5">
            {!capturedImage && !transformedImage && (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}
              />
            )}
            
            {capturedImage && !transformedImage && (
              <img src={capturedImage} className="w-full h-full object-cover" alt="Captured" />
            )}
            
            {transformedImage && (
              <img src={transformedImage} className="w-full h-full object-cover animate-in fade-in zoom-in duration-700" alt="Transformed" />
            )}

            {isProcessing && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-[#d4af37]/20 rounded-full"></div>
                  <div className="w-20 h-20 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin absolute inset-0"></div>
                </div>
                <div className="space-y-2">
                  <p className="font-cinzel text-2xl font-bold text-[#d4af37] tracking-widest">REWRITING HISTORY</p>
                  <p className="text-gray-400 italic">"Transporting you to the {selectedScenario.title}..."</p>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute inset-0 bg-red-950/60 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 space-y-4">
                <span className="text-4xl">⚠️</span>
                <p className="text-white font-bold max-w-sm">{error}</p>
                <button onClick={reset} className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-all">Try Again</button>
              </div>
            )}
            
            {/* Viewport Label */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 bg-black/60 backdrop-blur text-[10px] text-white font-bold rounded-full uppercase tracking-widest border border-white/20">
                {!capturedImage ? 'Live AR Feed' : transformedImage ? 'Historical Render' : 'Captured Frame'}
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {!capturedImage ? (
              <button 
                onClick={capturePhoto}
                className="w-20 h-20 bg-white/10 border-4 border-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all active:scale-90 shadow-lg shadow-white/5"
              >
                <div className="w-14 h-14 bg-white rounded-full"></div>
              </button>
            ) : (
              <>
                <button 
                  onClick={reset}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all font-bold border border-white/10"
                  disabled={isProcessing}
                >
                  Retake Photo
                </button>
                {!transformedImage && (
                  <button 
                    onClick={handleTransform}
                    disabled={isProcessing}
                    className="px-10 py-3 bg-[#d4af37] hover:bg-[#b8962d] text-[#0c0c0e] rounded-xl transition-all font-bold shadow-lg shadow-[#d4af37]/30 active:scale-95"
                  >
                    Generate AR Portrait
                  </button>
                )}
                {transformedImage && (
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = transformedImage;
                      link.download = `legacy-${station.id}-${selectedScenario.id}.png`;
                      link.click();
                    }}
                    className="px-10 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-all font-bold flex items-center gap-2 shadow-lg shadow-green-900/20 active:scale-95"
                  >
                    <span>📥</span> Save Memory
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Sidebar / Options */}
        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6 shadow-xl">
            <section className="space-y-4">
              <h3 className="font-cinzel text-xs font-bold text-[#d4af37] tracking-widest uppercase flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#d4af37]"></span>
                1. Select Role
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {BUILDER_ROLES.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    className={`p-3 rounded-lg text-left transition-all border ${
                      selectedRole.id === role.id 
                        ? 'bg-[#d4af37]/20 border-[#d4af37] text-white shadow-lg shadow-[#d4af37]/5' 
                        : 'bg-black/20 border-white/5 hover:border-white/20 text-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{role.icon}</span>
                      <span className="text-sm font-bold tracking-tight">{role.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="font-cinzel text-xs font-bold text-[#d4af37] tracking-widest uppercase flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#d4af37]"></span>
                2. Select Scenario
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {SCENARIOS.map((scen) => (
                  <button
                    key={scen.id}
                    onClick={() => setSelectedScenario(scen)}
                    className={`p-2.5 rounded-lg text-left transition-all border group relative overflow-hidden ${
                      selectedScenario.id === scen.id 
                        ? 'bg-[#d4af37]/20 border-[#d4af37] text-white shadow-lg shadow-[#d4af37]/5' 
                        : 'bg-black/20 border-white/5 hover:border-white/20 text-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <div className={`w-12 h-12 rounded overflow-hidden border transition-colors ${selectedScenario.id === scen.id ? 'border-[#d4af37]' : 'border-white/10'}`}>
                        <img src={scen.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100" alt="" />
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold leading-tight ${selectedScenario.id === scen.id ? 'text-white' : 'text-gray-300'}`}>{scen.title}</p>
                        <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{scen.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity rotate-12">🏺</div>
            <h4 className="text-sm font-bold text-white mb-2">Preserve the Past</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every creation supports the conservation efforts of the Giza Plateau Ministry of Antiquities. 
              <span className="text-[#d4af37] ml-1 cursor-pointer hover:underline">Learn more.</span>
            </p>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default PhotoBooth;
