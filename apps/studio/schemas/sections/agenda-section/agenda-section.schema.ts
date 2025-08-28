import { CalendarIcon } from '@sanity/icons';

export const agendaFields = [
  {
    name: 'title',
    title: 'Title',
    type: 'headlineWithHighlightComponent',
  },
  {
    name: 'description',
    title: 'Description',
    type: 'descriptionComponent',
  },
  {
    name: 'days',
    title: 'Days',
    type: 'array',
    of: [
      {
        type: 'object',
        fields: [
          {
            name: 'day',
            title: 'Day',
            type: 'string',
            description: 'The day of the conference (e.g., "Day 1", "Monday")',
          },
          {
            name: 'date',
            title: 'Date',
            type: 'string',
            description: 'The specific date (e.g., "June 15, 2024")',
          },
          {
            name: 'sessions',
            title: 'Sessions',
            type: 'array',
            of: [
              {
                type: 'object',
                fields: [
                  {
                    name: 'title',
                    title: 'Title',
                    type: 'string',
                  },
                  {
                    name: 'subsessions',
                    title: 'Subsessions',
                    type: 'array',
                    of: [
                      {
                        type: 'object',
                        fields: [
                          {
                            name: 'time',
                            title: 'Time',
                            type: 'string',
                            description:
                              'The time slot for this session (e.g., "9:00 AM - 10:30 AM")',
                          },
                          {
                            name: 'title',
                            title: 'Title',
                            type: 'string',
                          },
                          {
                            name: 'description',
                            title: 'Description',
                            type: 'descriptionComponent',
                          },
                          {
                            name: 'speakers',
                            title: 'Speakers',
                            type: 'array',
                            of: [
                              {
                                type: 'reference',
                                to: [{ type: 'speaker' }],
                              },
                            ],
                          },
                        ],
                        preview: {
                          select: {
                            time: 'time',
                            title: 'title',
                          },
                          prepare({ time, title }: { time: string; title: string }) {
                            return {
                              title:
                                [time, title].filter(Boolean).join(' – ') || 'Untitled Subsession',
                            };
                          },
                        },
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'agenda',
  title: 'Agenda Section',
  type: 'document',
  icon: CalendarIcon,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled Agenda Section';
      return {
        title: `${titleText}`,
        media: CalendarIcon,
      };
    },
  },
  fields: agendaFields,
};
