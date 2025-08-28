import { structureTool } from 'sanity/structure';
import { DocumentIcon, CogIcon, MenuIcon, UserIcon, PackageIcon, BlockContentIcon } from '@sanity/icons';

export const structure = structureTool({
  structure: (S) =>
    S.list()
      .title('Content')
      .items([
        S.documentTypeListItem('page').title('All Pages').icon(DocumentIcon),
        S.divider(),
        S.listItem()
          .title('Reusable Sections Vault')
          .icon(PackageIcon)
          .child(
            S.list()
              .title('Reusable Sections Vault')
              .items([
                S.documentTypeListItem('hero').title('Hero'),
                S.documentTypeListItem('about').title('About'),
                // S.documentTypeListItem('agenda').title('Agenda'),
                S.documentTypeListItem('speakers').title('Speakers'),
                S.documentTypeListItem('twoColumnContentSection').title('Two Column Content'),
                S.documentTypeListItem('cta').title('CTA'),
                S.documentTypeListItem('logos').title('Logos'),
              ])
          ),
        S.divider(),
        S.documentTypeListItem('speaker').title('All Speakers').icon(UserIcon),
        S.divider(),
        S.listItem()
          .title('Header (Navigation)')
          .icon(MenuIcon)
          .child(S.document().schemaType('header').documentId('header')),
        S.listItem()
          .title('Footer (Navigation)')
          .icon(BlockContentIcon)
          .child(S.document().schemaType('footer').documentId('footer')),
        S.divider(),  
        S.listItem()
          .title('Global SEO Settings')
          .icon(CogIcon)
          .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      ]),
});