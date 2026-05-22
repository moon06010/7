import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const text = "진화는 자연의 몫이 아니라 우리의 섭리다.";

export default function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), text.length * 100 + 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 bg-brand-black flex flex-col items-center justify-center z-50 cursor-pointer p-6"
      onClick={onComplete}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: 'easeInOut' } }}
    >
      <div className="text-gray-200 text-lg md:text-2xl font-light tracking-[0.2em] text-center mb-12">
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: index * 0.1, ease: 'easeOut' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
      
      <motion.div 
        className="text-gray-600 text-xs md:text-sm tracking-[0.3em] font-mono h-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: showPrompt ? [0.3, 1, 0.3] : 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {showPrompt ? "[ CLICK OR PRESS ENTER ]" : ""}
      </motion.div>
    </motion.div>
  );
}
