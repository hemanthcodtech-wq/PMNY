import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return !sessionStorage.getItem('pmny_splash_seen');
  });

  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    sessionStorage.setItem('pmny_splash_seen', '1');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      tl.fromTo(
        logoRef.current,
        { scale: 0.82, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }
      )
        .fromTo(
          textRef.current?.children || [],
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
          '-=0.25'
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
          '-=0.35'
        )
        .to(containerRef.current, {
          clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
          duration: 0.5,
          ease: 'power4.inOut',
        });
    }, containerRef);

    return () => ctx.revert();
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030D20] text-white px-6"
      aria-hidden="true"
    >
      {/* Subtle radial gold glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div ref={logoRef} className="relative z-10 flex flex-col items-center">
        <svg width="72" height="72" viewBox="0 0 48 48" fill="none" className="mb-5">
          <path
            d="M24 3L43 14V34L24 45L5 34V14L24 3Z"
            stroke="#D4AF37"
            strokeWidth="1.5"
            fill="#081C3D"
          />
          <path d="M14 28L24 14L34 28" stroke="#F1D58A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 28H34" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M24 34V14M24 14L19 19M24 14L29 19"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="14" r="2.5" fill="#D4AF37" />
          <circle cx="14" cy="28" r="2.5" fill="#F1D58A" />
          <circle cx="34" cy="28" r="2.5" fill="#F1D58A" />
        </svg>
      </div>

      <div ref={textRef} className="relative z-10 text-center max-w-md">
        <h2 className="font-sora text-3xl sm:text-4xl font-extrabold tracking-[0.2em] text-white">
          PMNY
        </h2>
        <p className="font-inter text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#D4AF37] mt-2">
          Partnership Management &amp; Networking Company
        </p>
        <p className="font-jakarta text-xs sm:text-sm text-slate-300 mt-3">
          Building Opportunities. Empowering Entrepreneurs. Growing Together.
        </p>
      </div>

      {/* Gold progress line */}
      <div className="relative z-10 w-48 h-[2px] bg-white/10 mt-8 overflow-hidden rounded-full">
        <div
          ref={progressRef}
          className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#F1D58A] to-[#D4AF37] origin-left"
        />
      </div>
    </div>
  );
}
