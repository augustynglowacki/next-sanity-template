import type { ImageProps as NextImageProps } from 'next/image';
import type { BaseImage } from '@/types/base';

export type ImageProps = Omit<NextImageProps, 'src'> & {
  src: BaseImage;
};
