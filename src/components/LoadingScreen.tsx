import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Small buffer after 100%
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#1e122b] z-[999] flex flex-col items-center justify-center font-sans overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute w-[50vw] h-[50vw] rounded-full bg-[#4338ca]/10 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Futuristic SVG Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-[#4338ca] to-[#22d3ee] rounded-full blur opacity-30 animate-pulse" />
          <svg className="w-16 h-16 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M20 50 L50 20 L80 50 L50 80 Z"
              stroke="url(#loading-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
            />
            <defs>
              <linearGradient id="loading-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4338ca" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Text Details */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white text-xl font-bold tracking-[0.2em] uppercase mb-1 font-display"
        >
          Safwan
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.4 }}
          className="text-purple-300 text-xs tracking-wider uppercase mb-8"
        >
          Initializing Portfolio
        </motion.p>

        {/* Progress Bar Container */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-[#4338ca] via-[#a78bfa] to-[#22d3ee]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <motion.span
          className="mt-3 text-[#22d3ee] font-mono text-sm font-semibold tracking-widest text-glow"
        >
          {Math.min(Math.round(progress), 100)}%
        </motion.span>
      </div>

      {/* Floating abstract code/grids in background */}
      <div className="absolute inset-0 opacity-10 flex flex-col justify-between p-8 pointer-events-none font-mono text-[9px] text-[#a78bfa] leading-relaxed">
        <div className="flex justify-between">
          <span>SYS_INIT: OK</span>
          <span>FPS: 60.00</span>
        </div>
        <div className="flex justify-between">
          <span>PORTFOLIO_VER: 2.5.0</span>
          <span>LOC: 127.0.0.1</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
