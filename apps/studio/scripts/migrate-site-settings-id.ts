// This is an example migration script, setup in the repository for a blueprint regarding future migrations.
import { createClient } from '@sanity/client';

const client = createClient({
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET!,
  apiVersion: '2024-03-20',
  useCdn: false,
  token: process.env.SANITY_STUDIO_WRITE_TOKEN,
});

async function migrateSiteSettingsId() {
  try {
    // Get the existing site settings document
    const existingSiteSettings = await client.getDocument('df237b01-7f9c-4e67-978f-8e9da5882fc3');

    if (!existingSiteSettings) {
      throw new Error('Site settings document not found');
    }

    // Create new document with _id: 'siteSettings'
    await client.createOrReplace({
      ...existingSiteSettings,
      _id: 'siteSettings',
    });

    console.log('✅ Successfully created new site settings document with _id: "siteSettings"');
    console.log(
      '⚠️  Original document was preserved. Once you verify everything works, you can delete it manually.'
    );
  } catch (error) {
    console.error('❌ Migration failed:', error);
  }
}

migrateSiteSettingsId();
