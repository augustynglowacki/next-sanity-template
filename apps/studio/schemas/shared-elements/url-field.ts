import { Rule } from '@sanity/types';

export default {
  name: 'href',
  title: 'URL',
  type: 'string',
  description: [
    'Format examples',
    `Anchor links: #section`,
    `Email links: mailto:email@example.com`,
  ].join(' • '),
  validation: (Rule: Rule) =>
    Rule.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }).custom(
      (url: string | undefined) => {
        if (!url) return true;
        if (url.startsWith('mailto:') || url.startsWith('tel:')) return true;
        if (/\s/g.test(url)) return 'URL cannot contain spaces';

        // Handle anchor links
        const [path, hash] = url.split('#');
        const cleanPath = path.endsWith('/') ? path : `${path}/`;

        if (!url.includes('://') && !url.includes('?') && !hash && !cleanPath.endsWith('/')) {
          return 'URL should end with a trailing slash';
        }
        return true;
      }
    ),
};
