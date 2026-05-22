import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import { Character } from '../data';

interface ProfilePageProps {
  onBack: () => void;
  character: Character;
}

export default function ProfilePage({ onBack, character }: ProfilePageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getSecurityLevelBadge = (level: number) => {
    switch(level) {
      case 1: return "bg-red-900/40 text-red-400 border-red-500/30";
      case 2: return "bg-yellow-900/30 text-yellow-500 border-yellow-500/30";
      case 4: return "bg-gray-800/60 text-gray-400 border-gray-600/40";
      default: return "bg-gray-800/60 text-gray-400 border-gray-600/40";
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-brand-black flex flex-col text-gray-300"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.5 } }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-black/90 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center">
        <button 
          onClick={onBack}
          className="p-3 -ml-3 mr-4 rounded-full hover:bg-white/10 transition-colors text-white group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs text-brand-accent-light flex items-center tracking-widest font-mono mb-1">
            <span className="w-1.5 h-1.5 bg-brand-accent-light rounded-full mr-2"></span>
            PERSONNEL DATABASE
          </span>
          <span className="text-base md:text-lg font-light tracking-wide text-white">CLR-1 Profile</span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-24">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-1/3 flex justify-center"
          >
            <div className="w-64 h-80 border border-white/10 flex items-center justify-center bg-brand-charcoal relative overflow-hidden group">
               <div className="absolute inset-0 bg-brand-accent/5"></div>
               {character.image ? (
                 <img src={character.image} alt={character.name} className="absolute inset-0 w-full h-full object-cover object-[center_20%]" />
               ) : (
                 <div className="text-xs font-mono text-gray-600 text-center tracking-widest leading-loose z-10 w-full h-full flex items-center justify-center">
                   [ PROFILE<br/>PICTURE ]
                 </div>
               )}
               <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-white/20 z-10"></div>
               <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-white/20 z-10"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-2/3 space-y-8"
          >
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-center space-x-3">
                <div className="text-brand-accent-light font-mono text-sm tracking-widest uppercase">{character.role}</div>
                <div className={`px-2 py-0.5 rounded-sm border text-[10px] font-mono tracking-widest ${getSecurityLevelBadge(character.securityLevel)}`}>
                  SEC LEVEL {character.securityLevel}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl text-white font-light">{character.name}</h1>
            </div>

            <div className="w-12 h-[1px] bg-white/20"></div>

            <div className="space-y-6">
              <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase">Briefing</h2>
              <p className="text-gray-300 font-light text-base md:text-lg leading-relaxed">
                {character.bio}
              </p>
            </div>

            {character.stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-brand-charcoal/20 border border-white/5 p-6 mt-8">
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Nationality</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.nationality}</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Age</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.age}</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">DOB</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.dob}</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Blood Type</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.bloodType}</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Height</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.height}</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">MBTI</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.mbti}</span>
                </div>
                <div className="col-span-2 flex flex-col space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Education</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.education}</span>
                </div>
                <div className="col-span-2 md:col-span-4 flex flex-col space-y-1 mt-2 md:mt-0">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Military Record</span>
                  <span className="text-sm text-gray-200 font-light uppercase tracking-wide">{character.stats.military}</span>
                </div>
              </div>
            )}

            {/* Gallery Section */}
            {character.gallery && character.gallery.length > 0 && (
              <div className="space-y-6 mt-12">
                <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase">Photographic Evidence</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {character.gallery.map((imgUrl, idx) => {
                    const isClassified = idx === 2;
                    return (
                      <button 
                        key={idx} 
                        onClick={() => setSelectedImage(imgUrl)}
                        className="relative w-full aspect-[2/3] border border-white/10 hover:border-brand-accent-light/50 transition-colors overflow-hidden group bg-brand-charcoal/20 flex items-center justify-center"
                      >
                        <img 
                          src={imgUrl} 
                          alt={`Gallery ${idx + 1}`} 
                          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${isClassified ? 'blur-md scale-110 opacity-40 group-hover:blur-sm group-hover:scale-105 group-hover:opacity-60' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105'}`} 
                        />
                        {!isClassified && <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors"></div>}
                        
                        {isClassified && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                            <span className="text-red-500 font-mono text-xs md:text-sm tracking-widest border border-red-500/50 bg-red-950/50 px-4 py-1.5 backdrop-blur-sm transform group-hover:scale-105 transition-all">CLASSIFIED</span>
                            <span className="text-white/50 text-[10px] uppercase tracking-widest mt-2 font-mono group-hover:text-white/80 transition-colors">Tap to Authenticate</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Full screen modal for image */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 text-white/50 hover:text-white transition-colors"
            >
              <X size={28} />
            </button>
            <motion.img 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={selectedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-full object-contain border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
