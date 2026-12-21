import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Resilient media wrapper implementing a clean gradient + icon fallback
 * if an image fails to load.
 */
export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B] text-slate-300 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BarChart3 className="w-8 h-8 text-blue-400/80" aria-hidden="true" />
        <span className="text-sm font-medium text-center text-slate-300 max-w-xs">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B0F17] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
