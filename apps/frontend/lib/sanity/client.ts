import type { SanityClient } from 'next-sanity';
import { createClient, defineLive } from 'next-sanity';
import type { CustomSanityFetchParams } from './types';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.NEXT_PUBLIC_SANITY_READ_TOKEN;

if (!projectId) {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable');
}

// === Sanity Client and Live Preview Configuration ===
// Provides configured Sanity client with live preview support

export const client: SanityClient = createClient({
  projectId,
  dataset,
  useCdn: false,
  apiVersion: '2024-03-19',
  perspective: 'published',
  stega: {
    studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL,
  },
});

const { sanityFetch, SanityLive } = defineLive({
  client,
  browserToken: token,
  serverToken: token,
});

export { SanityLive };

export async function customSanityFetch<QueryResponse>({
  query,
  params = {},
  options = {},
}: CustomSanityFetchParams): Promise<QueryResponse | null> {
  if (!query) {
    console.error('Query is required for customSanityFetch');
    return null;
  }

  try {
    const result = await sanityFetch({
      query,
      params,
      tags: ['sanity-data'],
      ...options,
    });
    return result?.data as QueryResponse;
  } catch (error) {
    console.error(
      `Error fetching data: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
    return null;
  }
}
