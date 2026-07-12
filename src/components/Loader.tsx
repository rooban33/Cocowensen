import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExiting(true);
            setTimeout(onComplete, 700);
          }, 300);
          return 100;
        }
        return prev + 1.5;
      });
    }, 25);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path
                d="M32 8 C24 8 16 16 16 28 C16 40 24 56 32 56 C40 56 48 40 48 28 C48 16 40 8 32 8Z"
                fill="hsl(var(--primary))"
                opacity="0.15"
              />
              <path
                d="M32 12 Q26 20 28 32 Q30 44 32 52 Q34 44 36 32 Q38 20 32 12Z"
                fill="hsl(var(--primary))"
                opacity="0.4"
              />
              <path
                d="M20 24 Q26 28 32 26 Q38 28 44 24"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                fill="none"
                opacity="0.3"
              />
            </svg>
          </motion.div>

          {/* Brand name */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-display text-2xl font-bold text-foreground tracking-wide mb-10"
          >
            Cocowensen
          </motion.h1>

          {/* Progress bar */}
          <div className="w-48 h-[2px] bg-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>

          {/* Percentage */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.4 }}
            className="font-body text-xs text-muted-foreground mt-3 tabular-nums"
          >
            {Math.round(Math.min(progress, 100))}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
