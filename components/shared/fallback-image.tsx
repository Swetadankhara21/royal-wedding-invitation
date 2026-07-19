'use client';

import { useState } from 'react';
import { cn } from '@/utils/class-name';

type FallbackImageProps = {
  sources: string[];
  alt: string;
  className?: string;
  imageClassName?: string;
  fitClassName?: string;
  showTint?: boolean;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function FallbackImage({
  sources,
  alt,
  className,
  imageClassName,
  fitClassName = 'object-cover',
  showTint = true,
  priority,
  fill,
  width,
  height,
}: FallbackImageProps) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const src = sources[index] ?? sources[0] ?? '';

  const handleError = () => {
    if (index < sources.length - 1) {
      setIndex((current) => current + 1);
      return;
    }
    setFailed(true);
  };

  const image = !src || failed ? null : (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={cn(
        fill ? 'absolute inset-0 h-full w-full' : 'h-full w-full',
        fitClassName,
        imageClassName,
      )}
      onError={handleError}
    />
  );

  return (
    <div
      className={cn(
        'overflow-hidden',
        fill ? 'absolute inset-0' : 'relative',
        className,
      )}
    >
      {image}
      {showTint ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      ) : null}
    </div>
  );
}
