import { useEffect, useState } from 'react';

interface ParallaxState {
  bgPosY: number;
  contentTranslateY: number;
}

export function useParallax(enabled = true): ParallaxState {
  const [state, setState] = useState<ParallaxState>({ bgPosY: 50, contentTranslateY: 0 });

  useEffect(() => {
    if (!enabled) return;

    let currentScroll = window.scrollY || 0;
    let rafId = 0;
    const ease = 0.5;

    const animate = () => {
      const targetScroll = window.scrollY || document.documentElement.scrollTop || 0;
      currentScroll = currentScroll * (1 - ease) + targetScroll * ease;

      const nextBgPosY = 50 + currentScroll * 0.25;
      const nextContentTranslateY = currentScroll * -0.08;

      setState((prev) => {
        if (
          Math.abs(prev.bgPosY - nextBgPosY) < 0.05 &&
          Math.abs(prev.contentTranslateY - nextContentTranslateY) < 0.05
        ) {
          return prev;
        }
        return {
          bgPosY: nextBgPosY,
          contentTranslateY: nextContentTranslateY,
        };
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [enabled]);

  return state;
}
