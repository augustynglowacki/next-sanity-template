import { defineCliConfig } from 'sanity/cli';
import { projectConfig } from './config';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET,
  },
  studioHost: projectConfig.studioHost,
  autoUpdates: false,
});
