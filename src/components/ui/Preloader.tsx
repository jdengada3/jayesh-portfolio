"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 65);

    const timer = setTimeout(() => setVisible(false), 950);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04070d] px-6"
        >
          <div className="w-full max-w-sm space-y-5">
            <div className="flex items-center justify-between font-mono text-xs text-cyan-300">
              <span>JD // NEURAL ARCHITECTURE</span>
              <span>{progress}%</span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
              <span>INITIALIZING WEBGL LATTICE...</span>
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Skip →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
