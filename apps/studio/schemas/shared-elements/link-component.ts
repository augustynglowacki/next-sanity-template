import { Rule, ValidationContext } from '@sanity/types';
import urlField from './url-field';

const validateLinkFields = (
  value: string | undefined,
  context: ValidationContext,
  fieldName: string
) => {
  const parent = context.parent as { href?: string; label?: string } | undefined;

  // Check if the other field has a value, then this field becomes required
  if (fieldName === 'label' && parent?.href && !value) {
    return 'Link Text is required when URL is set';
  }
  if (fieldName === 'href' && parent?.label && !value) {
    return 'URL is required when Link Text is set';
  }

  // Additional URL validation
  if (fieldName === 'href' && value && !value.startsWith('mailto:') && !value.startsWith('tel:')) {
    if (/\s/g.test(value)) return 'URL cannot contain spaces';
    if (
      !value.includes('://') &&
      !value.includes('?') &&
      !value.includes('#') &&
      !value.endsWith('/')
    ) {
      return 'URL should end with a trailing slash';
    }
  }

  return true;
};

export default {
  title: 'Link Component',
  type: 'object',
  name: 'linkComponent',
  fields: [
    {
      type: 'string',
      name: 'label',
      title: 'Link Text',
      validation: (Rule: Rule) =>
        Rule.custom((label: string | undefined, context: ValidationContext) =>
          validateLinkFields(label, context, 'label')
        ),
    },
    urlField,
    {
      type: 'boolean',
      name: 'showArrow',
      title: 'Show Arrow',
      description: 'Check this if you want to show the arrow icon',
    },
  ],
};
