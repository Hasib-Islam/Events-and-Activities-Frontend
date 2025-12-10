'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  priority?: boolean;
  sizes?: string;
  quality?: number;
  containerClassName?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  fallbackSrc = '/default-avatar.png',
  className,
  fill = false,
  width,
  height,
  objectFit = 'cover',
  priority = false,
  sizes = '100vw',
  quality = 75,
  containerClassName,
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  const getOptimizedUrl = (url: string): string => {
    if (!url || url.startsWith('data:') || url.startsWith('http://localhost')) {
      return url;
    }

    if (url.includes('res.cloudinary.com')) {
      return url.replace('/upload/', '/upload/q_auto,f_auto,w_auto/');
    }

    return url;
  };

  const imageSrc = getOptimizedUrl(imgSrc);

  return (
    <div className={cn('relative overflow-hidden', containerClassName)}>
      <Image
        src={imageSrc || fallbackSrc}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={cn(
          'transition-opacity duration-300',
          className,
          hasError && 'opacity-0'
        )}
        style={{ objectFit }}
        onError={() => {
          setImgSrc(fallbackSrc);
          setHasError(true);
        }}
        priority={priority}
        sizes={sizes}
        quality={quality}
        unoptimized={false}
      />
      {hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
          <span className="text-white font-bold">
            {alt.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}
