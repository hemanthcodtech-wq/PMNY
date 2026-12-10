import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <div className="relative">
      {/* Diagonal Royal Navy & Gold Curtain Wipe on Route Enter */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[90] pointer-events-none bg-[#030D20] border-b-2 border-[#D4AF37]"
        aria-hidden="true"
      />

      {/* Thin Gold Accent Sweep */}
      <motion.div
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[91] pointer-events-none bg-gradient-to-r from-[#D4AF37] via-[#F1D58A] to-[#D4AF37]"
        aria-hidden="true"
      />

      {/* Content Unmask */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
