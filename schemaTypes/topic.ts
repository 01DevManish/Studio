// schemas/topic.ts
export default {
  name: 'topic',
  title: 'Topic',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'subject',
      title: 'Subject',
      type: 'reference',
      to: [{type: 'subject'}],
    },
  ],
}