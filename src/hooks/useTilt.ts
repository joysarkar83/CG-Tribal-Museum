import { useCallback, useState, type MouseEvent } from 'react';

export function useTilt(maxDegrees = 5) {
  const [transform, setTransform] = useState<string>('');

  const onMouseMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const dx = (x - rect.width / 2) / (rect.width / 2);
      const dy = (y - rect.height / 2) / (rect.height / 2);
      setTransform(
        `perspective(500px) rotateY(${dx * maxDegrees}deg) rotateX(${-dy * maxDegrees}deg)`,
      );
    },
    [maxDegrees],
  );

  const onMouseLeave = useCallback(() => {
    setTransform('');
  }, []);

  return {
    style: transform ? { transform } : undefined,
    onMouseMove,
    onMouseLeave,
  };
}
