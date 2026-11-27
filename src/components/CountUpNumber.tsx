import { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  durationMs?: number;
  className?: string;
}

/**
 * Animates a numeric value smoothly using an ease-out cubic curve
 * with tabular numerals to prevent horizontal layout shift.
 */
export function CountUpNumber({
  target,
  durationMs = 1100,
  className = '',
}: CountUpNumberProps) {
  const [value, setValue] = useState(0);
  const currentValueRef = useRef(0);

  useEffect(() => {
    const startValue = currentValueRef.current;

    if (durationMs <= 0 || startValue === target) {
      currentValueRef.current = target;
      setValue(target);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      currentValueRef.current = target;
      setValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();
    const delta = target - startValue;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Ease-out cubic: starts fast and decelerates cleanly near the target
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(startValue + delta * eased);

      currentValueRef.current = nextValue;
      setValue(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return (
    <span className={`inline-block tabular-nums tracking-tight ${className}`.trim()}>
      {value.toLocaleString('ko-KR')}
    </span>
  );
}
