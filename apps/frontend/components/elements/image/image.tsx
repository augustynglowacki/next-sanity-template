import NextImage from 'next/image';
import type { ImageProps } from './image.types';

export function Image({
  src,
  alt,
  fill = false,
  priority = false,
  sizes,
  className,
  ...props
}: ImageProps) {
  if (!src?.asset?.url) return null;

  return (
    <NextImage
      src={src.asset.url}
      alt={alt || src.asset.altText || ''}
      fill={fill}
      priority={priority}
      fetchPriority={priority ? 'high' : 'low'}
      sizes={sizes}
      className={className}
      quality={80}
      {...props}
    />
  );
}
