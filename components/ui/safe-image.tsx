'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { ImageOff } from 'lucide-react';

import { cn } from '@/lib/utils';

/**
 * next/image with a graceful fallback: if a product photo can't be loaded (a deleted
 * upload, a host that's down), show a quiet placeholder instead of a broken image.
 */
const SafeImage = ({ className, alt, ...props }: ImageProps) => {
  const [failedSrc, setFailedSrc] = useState<ImageProps['src'] | null>(null);

  if (failedSrc !== null && failedSrc === props.src) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        className={cn('flex items-center justify-center bg-muted text-muted-foreground', props.fill ? 'absolute inset-0' : '', className, 'object-none')}
        style={props.fill ? undefined : { width: props.width, height: props.height }}
      >
        <ImageOff className="h-1/5 max-h-10 w-1/5 max-w-10 opacity-40" aria-hidden />
      </span>
    );
  }

  return <NextImage {...props} alt={alt} className={className} onError={() => setFailedSrc(props.src)} />;
};

export default SafeImage;
