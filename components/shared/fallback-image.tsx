'use client';

import { useMemo, useState } from 'react';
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
  sizes,
  fill,
  width,
  height,
}: FallbackImageProps) {
  const initialSource = useMemo(() => sources[0] ?? '', [sources]);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const normalizeSrc = (value: string) => {
    if (!value) {
      return value;
    }

    if (value.startsWith('data:') || value.startsWith('blob:')) {
      return value;
    }

    return encodeURI(value);
  };

  const src = normalizeSrc(sources[index] ?? initialSource);
  const fallbackArt =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1600">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7B1113"/>
            <stop offset="100%" stop-color="#130B0A"/>
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="1600" fill="url(#bg)"/>
        <rect width="1200" height="1600" fill="url(#glow)"/>
        <circle cx="600" cy="540" r="210" fill="none" stroke="#D4AF37" stroke-width="10" opacity="0.7"/>
        <path d="M600 355c-58 102-150 170-150 272 0 94 68 155 150 155s150-61 150-155c0-102-92-170-150-272Z" fill="#FFF8EE" fill-opacity="0.12" stroke="#FFF8EE" stroke-opacity="0.35" stroke-width="6"/>
        <path d="M600 1020c-170 0-290 74-360 180h720c-70-106-190-180-360-180Z" fill="#D4AF37" fill-opacity="0.14"/>
        <circle cx="600" cy="820" r="46" fill="#FFF8EE" fill-opacity="0.24" stroke="#D4AF37" stroke-width="4"/>
        <text x="600" y="1230" text-anchor="middle" fill="#FFF8EE" font-family="Georgia, serif" font-size="52">Royal Wedding</text>
        <text x="600" y="1290" text-anchor="middle" fill="#D4AF37" font-family="Arial, sans-serif" font-size="28" letter-spacing="8">LUXURY INVITATION</text>
      </svg>
    `);

  return (
    <div className={cn('relative overflow-hidden', fill ? 'h-full w-full' : '', className)}>
      {src && !failed ? (
        fill ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={cn('absolute inset-0 h-full w-full', fitClassName, imageClassName)}
            onError={() => {
              if (index < sources.length - 1) {
                setIndex((current) => current + 1);
              } else {
                setFailed(true);
              }
            }}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            width={width}
            height={height}
            className={cn('h-full w-full', fitClassName, imageClassName)}
            onError={() => {
              if (index < sources.length - 1) {
                setIndex((current) => current + 1);
              } else {
                setFailed(true);
              }
            }}
          />
        )
      ) : (
        <img
          src={fallbackArt}
          alt={alt}
          aria-hidden="true"
          className={cn('absolute inset-0 h-full w-full object-cover', imageClassName)}
        />
      )}
      {showTint ? <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" /> : null}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
    </div>
  );
}
