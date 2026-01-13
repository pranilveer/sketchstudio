'use client';

import { useEffect, ReactNode } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafId: number;

    try {
      lenis = new Lenis({
        duration: 0.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      function raf(time: number) {
        if (lenis) {
          lenis.raf(time);
        }
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    } catch (error) {
      console.warn('Lenis initialization failed:', error);
    }

    return () => {
      try {
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
        if (lenis) {
          lenis.destroy();
        }
      } catch (error) {
        console.warn('Lenis cleanup failed:', error);
      }
    };
  }, []);

  return <>{children}</>;
}
