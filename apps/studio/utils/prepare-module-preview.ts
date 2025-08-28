export interface PrepareModulePreviewProps {
  title: string;
  moduleTitle: string;
  isReusedContent: boolean;
  reusedContent: any;
  hiddenText?: string;
}

export function prepareModulePreview({
  title,
  moduleTitle,
  isReusedContent,
  reusedContent,
  hiddenText = '',
}: PrepareModulePreviewProps) {
  const reusedText = isReusedContent ? ' 🔄' : '';

  let subtitle = 'Inline content';
  if (isReusedContent) {
    subtitle = reusedContent ? 'Reused content' : '⚠️ Please select content to reuse';
  }

  return {
    title: `${moduleTitle}${title ? ` - ${title}` : ''}${hiddenText}${reusedText}`,
    subtitle,
  };
}
