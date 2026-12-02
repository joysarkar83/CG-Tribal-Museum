import { useEffect, useState, type RefObject } from 'react';

interface UseCountUpOptions {
  target: number;
  durationMs?: number;
  plus?: boolean;
  easeOut?: boolean;
  resetKey?: string | number;
}

export function useCountUp(
  containerRef: RefObject<HTMLElement | null>,
  { target, durationMs = 2000, plus = false, easeOut = false, resetKey }: UseCountUpOptions,
): string {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    setDisplayValue(0);
    let animationFrameId = 0;
    let hasStarted = false;

    const startAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;
      let startTimestamp: number | null = null;

      const step = (timestamp: number) => {
        if (startTimestamp === null) startTimestamp = timestamp;
        const rawProgress = Math.min((timestamp - startTimestamp) / durationMs, 1);
        const easedProgress = easeOut ? 1 - (1 - rawProgress) * (1 - rawProgress) : rawProgress;
        setDisplayValue(Math.floor(easedProgress * target));
        if (rawProgress < 1) {
          animationFrameId = requestAnimationFrame(step);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [containerRef, target, durationMs, easeOut, resetKey]);

  return `${displayValue}${plus ? '+' : ''}`;
}
