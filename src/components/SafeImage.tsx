import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  origin?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  scale = 1,
  origin = '50% 50%',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E2E8F0] p-8 text-center text-[#102A43] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="mb-3 h-7 w-7 text-[#0284C7]" strokeWidth={1.5} />
        <p className="max-w-xs text-sm font-medium text-[#102A43]">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
      style={{
        objectPosition,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: origin,
      }}
    />
  );
}
