export default {
  name: 'headlineWithHighlightComponent',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [
          {
            title: 'Highlight',
            value: 'highlight',
          },
        ],
        annotations: [],
      },
    },
  ],
};
