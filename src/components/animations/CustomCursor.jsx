import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const customLabel = target.getAttribute('data-cursor');
        setLabel(customLabel || '');
        setIsPointer(true);
      } else {
        setLabel('');
        setIsPointer(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9990] hidden lg:block"
      aria-hidden="true"
    >
      {/* Outer Gold Ring */}
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
        className={`fixed top-0 left-0 rounded-full border border-[#D4AF37] transition-all duration-150 ease-out flex items-center justify-center ${
          label
            ? 'w-20 h-20 bg-[#081C3D]/90 text-[#F1D58A] border-[#F1D58A]'
            : isPointer
            ? 'w-10 h-10 bg-[#D4AF37]/10'
            : 'w-7 h-7'
        }`}
      >
        {label && (
          <span className="font-inter text-[9px] font-bold tracking-[0.18em] uppercase">
            {label}
          </span>
        )}
      </div>

      {/* Inner Royal Navy Dot */}
      {!label && (
        <div
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          }}
          className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#D4AF37] transition-transform duration-75"
        />
      )}
    </div>
  );
}
