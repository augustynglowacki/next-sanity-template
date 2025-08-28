import { UserIcon } from '@sanity/icons';

export default {
  name: 'speaker',
  title: 'Speaker',
  type: 'document',
  icon: UserIcon,
  preview: {
    select: {
      title: 'fullName',
      speakerRole: 'speakerRole',
      media: 'image',
    },
    prepare({ title, speakerRole, media }: { title: string; speakerRole: string; media: any }) {
      return {
        title,
        subtitle: speakerRole,
        media: media || UserIcon,
      };
    },
  },
  fields: [
    {
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      description: "The speaker's complete name as it should appear on the website",
    },
    {
      name: 'speakerRole',
      title: 'Role',
      type: 'string',
      description: 'The speaker\'s job title or role (e.g., "CEO", "Senior Developer")',
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'descriptionComponent',
      preview: {
        select: {
          text: 'bio[0].children[0].text',
        },
        prepare({ text }: { text: string }) {
          return {
            title: text || 'No bio',
          };
        },
      },
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
};
