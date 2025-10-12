// schemas/subject.ts
export default {
  name: 'subject',
  title: 'Subject',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'branch',
      title: 'Branch',
      type: 'reference',
      to: [{type: 'branch'}],
    },
  ],
}