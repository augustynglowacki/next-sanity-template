import urlField from './url-field';

export default {
  title: 'Description Component',
  name: 'descriptionComponent',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [{ title: 'Bullet', value: 'bullet' }],
      marks: {
        decorators: [
          {
            title: 'Bold',
            value: 'strong',
          },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              { ...urlField, name: 'href' },
              {
                name: 'label',
                type: 'string',
                title: 'Link Text',
                description: 'Optional, if not provided the linked text will be used',
              },
            ],
          },
        ],
      },
    },
  ],
};
