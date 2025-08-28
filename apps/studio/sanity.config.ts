import { defineConfig, type SchemaTypeDefinition } from 'sanity';
import { media } from 'sanity-plugin-media';
import { presentationTool, defineDocuments, defineLocations } from 'sanity/presentation';
import { schemaTypes } from './schemas';
import { structure } from './desk-structure';
import Logo from './logo';
import { projectConfig } from './config';

export default defineConfig({
  name: 'default',
  title: `${projectConfig.name} - [${process.env.SANITY_STUDIO_DATASET?.charAt(0).toUpperCase()}${process.env.SANITY_STUDIO_DATASET?.slice(1)}]`,
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET!,

  plugins: [
    structure,
    presentationTool({
      title: 'Visual Editor',
      allowOrigins: [process.env.SANITY_STUDIO_FRONTEND_URL!, process.env.SANITY_STUDIO_FRONTEND_URL!.replace('www.', '')],
      previewUrl: {
        origin: process.env.SANITY_STUDIO_FRONTEND_URL!,
        previewMode: {
          enable: '/api/draft-mode/enable',
          disable: '/api/draft-mode/disable',
        },
      },
      resolve: {
        mainDocuments: defineDocuments([
          {
            route: '/',
            filter: `_type == "page" && slug.current == '/'`,
          },
          {
            route: '/:slug',
            filter: `_type == "page" && slug.current == $slug || _id == $slug`,
          },
        ]),
        locations: {
          page: defineLocations({
            select: {
              title: 'title',
              slug: 'slug.current',
            },
            resolve: (doc) => ({
              locations: [
                {
                  title: doc?.title || 'Untitled',
                  href: doc?.slug === '/' ? '/' : doc?.slug ? `/${doc.slug}` : '/',
                },
              ],
            }),
          }),
        },
      },
    }),
    media(),
  ],
  icon: Logo,
  schema: {
    types: schemaTypes as SchemaTypeDefinition[],
  },
});
