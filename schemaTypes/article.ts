// schemas/article.ts
export default {
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'topic',
      title: 'Topic',
      type: 'reference',
      to: [{type: 'topic'}],
    },
    {
      name: 'body',
      title: 'Body',
      type: 'blockContent', // This is for rich text
    },
  ],
}