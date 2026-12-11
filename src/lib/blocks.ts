import { fields } from '@keystatic/core'

export const pageBlocks = {
  richText: {
    label: 'Rich Text',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      body: fields.markdoc.inline({ label: 'Body' }),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Rich Text',
  },
  textWithMedia: {
    label: 'Text with Media',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      body: fields.markdoc.inline({ label: 'Body' }),
      image: fields.image({
        label: 'Media Image',
        directory: 'public/images/blocks',
        publicPath: '/images/blocks/',
        validation: { isRequired: true },
      }),
      alt: fields.text({
        label: 'Media Alt Text',
        validation: { isRequired: true },
      }),
      mediaPosition: fields.select({
        label: 'Media Position',
        options: [
          { label: 'Left', value: 'left' },
          { label: 'Right', value: 'right' },
        ],
        defaultValue: 'right',
      }),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Text with Media',
  },
  projectList: {
    label: 'Project List',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      vertical: fields.relationship({
        label: 'Filter by Vertical (optional)',
        collection: 'verticals',
      }),
      featuredOnly: fields.checkbox({
        label: 'Featured Only',
        defaultValue: false,
      }),
      projects: fields.multiRelationship({
        label: 'Selected Projects (optional)',
        collection: 'projects',
      }),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Project List',
  },
  peopleList: {
    label: 'People List',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      group: fields.select({
        label: 'Filter by Group',
        options: [
          { label: 'All', value: 'all' },
          { label: 'Founder and CEO', value: 'founder-ceo' },
          { label: 'Co-founder', value: 'co-founder' },
          { label: 'Director', value: 'director' },
          { label: 'Executive', value: 'executive' },
        ],
        defaultValue: 'all',
      }),
      people: fields.multiRelationship({
        label: 'Selected People (optional)',
        collection: 'people',
      }),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'People List',
  },
  definitionList: {
    label: 'Definition List',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      items: fields.array(
        fields.object({
          label: fields.text({
            label: 'Label',
            validation: { isRequired: true },
          }),
          value: fields.text({
            label: 'Value',
            multiline: true,
            validation: { isRequired: true },
          }),
        }),
        {
          label: 'Facts',
          validation: { length: { min: 1 } },
          itemLabel: (props) => props.fields.label.value || 'Fact',
        },
      ),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Definition List',
  },
  callToAction: {
    label: 'Call to Action',
    schema: fields.object({
      heading: fields.text({
        label: 'Heading',
        validation: { isRequired: true },
      }),
      summary: fields.text({
        label: 'Summary',
        multiline: true,
      }),
      actionLabel: fields.text({
        label: 'Action Label',
        validation: { isRequired: true },
      }),
      actionUrl: fields.text({
        label: 'Action URL',
        validation: { isRequired: true },
      }),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Call to Action',
  },
  timeline: {
    label: 'Timeline',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      entries: fields.array(
        fields.object({
          dateLabel: fields.text({
            label: 'Date Label',
            validation: { isRequired: true },
          }),
          title: fields.text({
            label: 'Title',
            validation: { isRequired: true },
          }),
          description: fields.text({
            label: 'Description',
            multiline: true,
          }),
        }),
        {
          label: 'Entries',
          validation: { length: { min: 1 } },
          itemLabel: (props) => props.fields.title.value || 'Entry',
        },
      ),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Timeline',
  },
  faq: {
    label: 'FAQ',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      items: fields.array(
        fields.object({
          question: fields.text({
            label: 'Question',
            validation: { isRequired: true },
          }),
          answer: fields.markdoc.inline({ label: 'Answer' }),
        }),
        {
          label: 'Questions',
          validation: { length: { min: 1 } },
          itemLabel: (props) => props.fields.question.value || 'Question',
        },
      ),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'FAQ',
  },
  partnerList: {
    label: 'Partner List (permission required)',
    schema: fields.object({
      heading: fields.text({ label: 'Heading' }),
      partners: fields.array(
        fields.object({
          name: fields.text({
            label: 'Partner Name',
            validation: { isRequired: true },
          }),
          logo: fields.image({
            label: 'Logo',
            directory: 'public/images/partners',
            publicPath: '/images/partners/',
          }),
          alt: fields.text({ label: 'Logo Alt Text' }),
          url: fields.url({ label: 'Website URL' }),
          permissionGranted: fields.checkbox({
            label: 'Explicit partner permission granted',
            defaultValue: false,
          }),
        }),
        {
          label: 'Partners',
          itemLabel: (props) => props.fields.name.value || 'Partner',
        },
      ),
    }),
    itemLabel: (props: { fields: { heading: { value: string } } }) =>
      props.fields.heading.value || 'Partner List',
  },
}
