import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 500);
          return 100;
        }
        return Math.min(p + Math.random() * 18 + 4, 100);
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
          style={{ background: '#0B1829' }}
        >
          {/* Subtle grid */}
          <div className="absolute inset-0 pattern-grid opacity-40" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Icon mark */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-7"
            >
              <div className="w-20 h-20 rounded-full border border-orange-500/30 flex items-center justify-center relative">
                <div className="absolute inset-[6px] rounded-full bg-orange-500/8" />
                <svg width="36" height="36" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="8" width="16" height="3" rx="0.5" fill="#E8621A" opacity="0.95"/>
                  <rect x="4" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.75"/>
                  <rect x="13" y="3" width="3" height="14" rx="0.5" fill="#E8621A" opacity="0.75"/>
                </svg>
              </div>
            </motion.div>

            {/* Wordmark */}
            <h1 className="font-display text-5xl text-white tracking-tight mb-1">Laxmi Iron Works</h1>
            <p className="font-elegant text-orange-400/60 italic text-lg mb-10">Precision. Passion. Perfection.</p>

            {/* Progress */}
            <div className="w-52 h-0.5 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-orange-500 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <p className="text-steel-600 text-xs font-sans mt-4 tracking-widest uppercase">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
