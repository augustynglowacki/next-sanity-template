// === Sanity Types ===
// Shared types for Sanity client and fetch utilities
import type { QueryParams, SanityClient } from 'next-sanity';

export type SanityFetchOptions = {
  perspective?: 'published' | 'previewDrafts' | 'drafts';
  stega?: boolean;
  useCdn?: boolean;
  requestTag?: string;
};

export type CustomSanityFetchParams = {
  query: string;
  params?: QueryParams;
  options?: SanityFetchOptions;
};

export type SanitySourceMap = {
  documents: Record<string, unknown>;
  paths: Record<string, string[]>;
  refs: Record<string, string[]>;
};

export type SanityLiveQuery<T> = {
  data: T;
  sourceMap: SanitySourceMap;
  tags: string[];
};

export type { SanityClient };
