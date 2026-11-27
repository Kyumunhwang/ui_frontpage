import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
}

/**
 * Reveals text character by character with a blinking cursor indicator.
 */
export function TypewriterText({
  text,
  speedMs = 90,
  className = '',
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || speedMs <= 0) {
      setDisplayed(text);
      return;
    }

    setDisplayed('');
    const chars = Array.from(text);
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(chars.slice(0, index).join(''));
      if (index >= chars.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.05em] w-[2.5px] translate-y-[0.12em] rounded-full bg-[#3182F6]"
        style={{ animation: 'cursor-blink 0.9s infinite' }}
      />
    </span>
  );
}
