import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ isLoading, finishLoading }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => finishLoading(), 500); // Small delay after 100%
          return 100;
        }
        // Random increment to simulate loading progress
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [isLoading, finishLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F172A]"
        >
          {/* Animated Glow Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08)_0%,transparent_70%)]" />
          
          <div className="relative flex flex-col items-center">
            {/* Spinning Gradient Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-28 h-28 rounded-full border-t-2 border-r-2 border-accentPurple border-b border-l border-transparent relative flex items-center justify-center"
            >
              {/* Inner ring spinning reverse */}
              <div className="absolute w-20 h-20 rounded-full border-b-2 border-l-2 border-accentCyan border-t border-r border-transparent animate-[spin_1s_linear_infinite_reverse]" />
            </motion.div>
            
            {/* Logo in Loader */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute text-xl font-bold font-outfit tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan"
              style={{ top: '38%' }}
            >
              SJK
            </motion.div>

            {/* Percentage Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 text-4xl font-extrabold font-outfit text-white tracking-wider flex items-baseline"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">
                {Math.min(count, 100)}
              </span>
              <span className="text-sm text-slate-500 ml-1">%</span>
            </motion.div>

            {/* Animated Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.5, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-2 text-xs uppercase tracking-widest text-slate-400 font-poppins"
            >
              Initializing Digital Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
