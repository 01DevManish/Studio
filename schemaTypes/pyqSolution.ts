import {defineType} from 'sanity'

export default defineType({
  name: 'pyqSolution',
  title: 'PYQ Solution',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Question Title',
      type: 'string',
      description: 'The short version of the question, e.g., "GATE 2023 CSE, Q5"',
    },
    {
      name: 'questionBody',
      title: 'Full Question Text',
      type: 'blockContent',
    },
    {
      name: 'solution',
      title: 'Detailed Solution',
      type: 'blockContent',
    },
    {
      name: 'topic',
      title: 'Topic',
      type: 'reference',
      to: [{type: 'topic'}],
    },
    {
      name: 'examYear',
      title: 'Exam Year',
      type: 'number',
    },
  ],
})