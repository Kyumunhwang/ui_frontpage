interface LandscapeThumbProps {
  variant?: 'blue' | 'muted';
  className?: string;
}

/**
 * Shared mountain-and-sun placeholder illustration matching the reference visual style.
 */
export function LandscapeThumb({
  variant = 'blue',
  className = 'h-24 w-full',
}: LandscapeThumbProps) {
  const bg = variant === 'blue' ? 'bg-[#F2F6FC]' : 'bg-[#F2F4F6]';
  const fillPrimary = variant === 'blue' ? '#1A64F2' : '#D1D6DB';
  const fillSecondary = variant === 'blue' ? '#70A8FF' : '#E2E6EB';

  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-xl ${bg} ${className}`}
    >
      <svg
        viewBox="0 0 140 90"
        className="h-full w-full max-h-full max-w-full"
        aria-hidden="true"
      >
        <circle cx="96" cy="26" r="10" fill={fillPrimary} />
        <path d="M12 78 L52 32 L78 60 L96 42 L128 78 Z" fill={fillPrimary} />
        <path d="M58 78 L96 42 L128 78 Z" fill={fillSecondary} opacity="0.5" />
      </svg>
    </div>
  );
}
