/**
 * This file is used to allow Sanity Visual Editing to set the app in Draft Mode, which will load Visual Editing
 * and query draft content and preview the content as it will appear once everything is published
 */

import { defineEnableDraftMode } from 'next-sanity/draft-mode';
import { client } from '@/lib/sanity/client';

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: process.env.NEXT_PUBLIC_SANITY_READ_TOKEN }),
});
