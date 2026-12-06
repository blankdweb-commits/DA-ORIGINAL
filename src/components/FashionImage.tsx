import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface FashionImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  objectPosition?: 'center' | 'top';
  fallbackLabel?: string;
}

export const FashionImage: React.FC<FashionImageProps> = ({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[3/4]',
  objectPosition = 'top',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#191925] via-[#12121B] to-[#9333EA]/20 flex flex-col items-center justify-center p-6 text-center border border-white/[0.08] ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#F5B942] mb-2" aria-hidden="true" />
        <p className="font-editorial text-sm text-[#F8FAFC]">
          {fallbackLabel || 'Da Original Lookbook'}
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1 max-w-[22ch] line-clamp-2">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#12121B] ${aspectClassName} ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#191925] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${
          objectPosition === 'top' ? 'object-top' : 'object-center'
        } transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};
