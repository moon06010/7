import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BgmPlayerProps {
  isVisible: boolean;
  shouldPlay: boolean;
}

export default function BgmPlayer({ isVisible, shouldPlay }: BgmPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    if (shouldPlay) {
      if (!isPlaying) {
        audioRef.current.volume = 0.3;
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch((e) => {
            console.warn('Audio play failed:', e);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [shouldPlay]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch((e) => {
            console.warn('Audio play failed:', e);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      }
    }
  };

  return (
    <>
      <audio 
        ref={audioRef}
        loop
        src="https://joimage.uk/to/z/bgm.mp3" 
      />
      <AnimatePresence>
        {isVisible && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-4 bg-brand-charcoal/80 backdrop-blur-sm border border-white/10 rounded-full pl-4 pr-1 py-1 shadow-2xl"
          >
            <div className="text-[10px] md:text-xs font-mono text-gray-400 tracking-widest block">
              BGM
            </div>
            <div className="flex items-end space-x-1 h-3 mr-2">
              <motion.div 
                animate={isPlaying ? { height: ["4px", "12px", "6px", "14px", "4px"] } : { height: "2px" }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="w-[2px] bg-brand-accent-light"
              />
              <motion.div 
                animate={isPlaying ? { height: ["8px", "4px", "12px", "8px", "4px"] } : { height: "2px" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="w-[2px] bg-brand-accent-light"
              />
              <motion.div 
                animate={isPlaying ? { height: ["12px", "12px", "6px", "4px", "12px"] } : { height: "2px" }}
                transition={{ repeat: Infinity, duration: 1.0, ease: "linear" }}
                className="w-[2px] bg-brand-accent-light"
              />
            </div>
            <button 
              onClick={togglePlay}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white"
              title="Toggle Audio"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-1" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
