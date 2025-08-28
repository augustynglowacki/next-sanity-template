import type { ReusableContent } from '@/types/base';

export function mapDataToSection<T extends { _type: string }>(section: ReusableContent<T>): T {
  if (section.isReusedContent && section.reusedContent) {
    const { reusedContent, ...rest } = section;
    return { ...rest, ...reusedContent, _type: section._type };
  }
  const { ...rest } = section;
  return { ...rest, _type: section._type } as T;
}
