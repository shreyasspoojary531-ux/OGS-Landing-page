import { collection, config, fields, singleton } from '@keystatic/core'

import { pageBlocks } from './src/lib/blocks'

const storageKind = process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND
const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO

function resolveStorage() {
  if (
    storageKind === 'github' &&
    typeof githubRepo === 'string' &&
    /^[^/\s]+\/[^/\s]+$/.test(githubRepo)
  ) {
    const [owner, name] = githubRepo.split('/') as [string, string]
    return {
      kind: 'github' as const,
      repo: { owner, name },
    }
  }

  return {
    kind: 'local' as const,
  }
}

export default config({
  storage: resolveStorage(),
  ui: {
    brand: {
      name: 'OGS Softwares CMS',
    },
    navigation: {
      Content: ['verticals', 'projects', 'platforms', 'categories'],
      Company: ['people', 'news', 'jobs', 'pages'],
      Settings: ['siteSettings', 'navigation', 'footer', 'redirects'],
    },
  },
  collections: {
    verticals: collection({
      label: 'Verticals',
      slugField: 'name',
      path: 'content/verticals/*',
      columns: ['name', 'status', 'hasRoadmap', 'order'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Name',
            validation: { isRequired: true },
          },
        }),
        summary: fields.text({
          label: 'Summary',
          multiline: true,
        }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Priority', value: 'priority' },
            { label: 'Active', value: 'active' },
            { label: 'Planned', value: 'planned' },
          ],
          defaultValue: 'active',
        }),
        order: fields.integer({
          label: 'Order',
          defaultValue: 0,
        }),
        hasRoadmap: fields.checkbox({
          label: 'Has Roadmap',
          defaultValue: false,
        }),
        heroImage: fields.object(
          {
            image: fields.image({
              label: 'Hero Image',
              directory: 'public/images/verticals',
              publicPath: '/images/verticals/',
            }),
            alt: fields.text({ label: 'Hero Image Alt Text' }),
          },
          { label: 'Hero Image' },
        ),
        blocks: fields.blocks(pageBlocks, {
          label: 'Page Blocks',
        }),
        isFixture: fields.checkbox({
          label: 'Development Fixture',
          defaultValue: false,
        }),
      },
    }),

    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'content/projects/*',
      format: { contentField: 'longDescription' },
      columns: ['code', 'title', 'status', 'featured', 'published'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            validation: { isRequired: true },
          },
        }),
        code: fields.text({
          label: 'Project Code',
          description: 'Unique identifier, e.g. OG-001 for gaming or SW-001 for software.',
          validation: { isRequired: true },
        }),
        vertical: fields.relationship({
          label: 'Vertical',
          collection: 'verticals',
          validation: { isRequired: true },
        }),
        category: fields.relationship({
          label: 'Category',
          collection: 'categories',
        }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Own product', value: 'own-product' },
            { label: 'Client project', value: 'client-project' },
          ],
          defaultValue: 'own-product',
        }),
        platforms: fields.multiRelationship({
          label: 'Platforms',
          collection: 'platforms',
        }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Planned', value: 'planned' },
            { label: 'In development', value: 'in-development' },
            { label: 'In testing', value: 'in-testing' },
            { label: 'Live', value: 'live' },
            { label: 'On hold', value: 'on-hold' },
          ],
          defaultValue: 'planned',
        }),
        milestones: fields.array(
          fields.object({
            label: fields.text({
              label: 'Milestone Label',
              validation: { isRequired: true },
            }),
            date: fields.date({ label: 'Target Date' }),
            done: fields.checkbox({ label: 'Done', defaultValue: false }),
          }),
          {
            label: 'Milestones',
            itemLabel: (props) => props.fields.label.value || 'Milestone',
          },
        ),
        shortDescription: fields.text({
          label: 'Short Description',
          multiline: true,
        }),
        longDescription: fields.markdoc({
          label: 'Long Description',
        }),
        screenshots: fields.array(
          fields.object({
            image: fields.image({
              label: 'Screenshot',
              directory: 'public/images/projects',
              publicPath: '/images/projects/',
              validation: { isRequired: true },
            }),
            alt: fields.text({
              label: 'Alt Text',
              validation: { isRequired: true },
            }),
            caption: fields.text({ label: 'Caption' }),
          }),
          {
            label: 'Screenshots',
            itemLabel: (props) => props.fields.alt.value || 'Screenshot',
          },
        ),
        videoUrl: fields.url({
          label: 'Gameplay Video or Trailer URL',
        }),
        externalLinks: fields.object(
          {
            googlePlay: fields.url({ label: 'Google Play' }),
            youtubePlayables: fields.url({ label: 'YouTube Playables' }),
            appStore: fields.url({ label: 'Apple App Store' }),
            steam: fields.url({ label: 'Steam' }),
            website: fields.url({ label: 'Website' }),
          },
          { label: 'External Links' },
        ),
        releaseDate: fields.date({ label: 'Release Date' }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        isFixture: fields.checkbox({ label: 'Development Fixture', defaultValue: false }),
        published: fields.checkbox({ label: 'Published', defaultValue: false }),
        publishDate: fields.date({ label: 'Publish Date' }),
      },
    }),

    platforms: collection({
      label: 'Platforms',
      slugField: 'name',
      path: 'content/platforms/*',
      columns: ['name', 'group', 'status', 'order'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Name',
            validation: { isRequired: true },
          },
        }),
        group: fields.select({
          label: 'Group',
          options: [
            { label: 'Gaming', value: 'gaming' },
            { label: 'Software', value: 'software' },
          ],
          defaultValue: 'gaming',
        }),
        status: fields.select({
          label: 'Status',
          description: 'Confirm actual status with the owner (active, in preparation, or planned).',
          options: [
            { label: 'Unconfirmed (awaiting owner)', value: 'unconfirmed' },
            { label: 'Active', value: 'active' },
            { label: 'In preparation', value: 'in-preparation' },
            { label: 'Planned', value: 'planned' },
          ],
          defaultValue: 'unconfirmed',
        }),
        order: fields.integer({
          label: 'Order',
          defaultValue: 0,
        }),
      },
    }),

    categories: collection({
      label: 'Categories',
      slugField: 'name',
      path: 'content/categories/*',
      columns: ['name'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Name',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'Description',
          multiline: true,
        }),
      },
    }),

    people: collection({
      label: 'People',
      slugField: 'name',
      path: 'content/people/*',
      columns: ['name', 'designation', 'group', 'order'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Name',
            validation: { isRequired: true },
          },
        }),
        designation: fields.text({
          label: 'Designation',
          validation: { isRequired: true },
        }),
        group: fields.select({
          label: 'Group',
          options: [
            { label: 'Founder and CEO', value: 'founder-ceo' },
            { label: 'Co-founder', value: 'co-founder' },
            { label: 'Director', value: 'director' },
            { label: 'Executive', value: 'executive' },
          ],
          defaultValue: 'executive',
        }),
        photo: fields.object(
          {
            image: fields.image({
              label: 'Photo',
              directory: 'public/images/people',
              publicPath: '/images/people/',
            }),
            alt: fields.text({ label: 'Photo Alt Text' }),
          },
          { label: 'Photo' },
        ),
        bio: fields.text({
          label: 'Bio',
          multiline: true,
        }),
        links: fields.array(
          fields.object({
            label: fields.text({
              label: 'Label',
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: 'URL',
              validation: { isRequired: true },
            }),
          }),
          {
            label: 'Links',
            itemLabel: (props) => props.fields.label.value || 'Link',
          },
        ),
        order: fields.integer({
          label: 'Order',
          defaultValue: 0,
        }),
        isFixture: fields.checkbox({ label: 'Development Fixture', defaultValue: false }),
      },
    }),

    news: collection({
      label: 'News',
      slugField: 'title',
      path: 'content/news/*',
      format: { contentField: 'body' },
      columns: ['title', 'date', 'featured', 'published'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            validation: { isRequired: true },
          },
        }),
        date: fields.date({
          label: 'Date',
          validation: { isRequired: true },
        }),
        category: fields.relationship({
          label: 'Category',
          collection: 'categories',
        }),
        cover: fields.object(
          {
            image: fields.image({
              label: 'Cover Image',
              directory: 'public/images/news',
              publicPath: '/images/news/',
            }),
            alt: fields.text({ label: 'Cover Alt Text' }),
          },
          { label: 'Cover Image' },
        ),
        body: fields.markdoc({ label: 'Body' }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        isFixture: fields.checkbox({ label: 'Development Fixture', defaultValue: false }),
        published: fields.checkbox({ label: 'Published', defaultValue: false }),
        publishDate: fields.date({ label: 'Publish Date' }),
      },
    }),

    jobs: collection({
      label: 'Jobs',
      slugField: 'title',
      path: 'content/jobs/*',
      format: { contentField: 'description' },
      columns: ['title', 'department', 'type', 'location', 'status', 'published'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            validation: { isRequired: true },
          },
        }),
        department: fields.text({ label: 'Department' }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Full-time', value: 'full-time' },
            { label: 'Part-time', value: 'part-time' },
            { label: 'Contract', value: 'contract' },
            { label: 'Internship', value: 'internship' },
          ],
          defaultValue: 'full-time',
        }),
        location: fields.text({ label: 'Location' }),
        description: fields.markdoc({ label: 'Description' }),
        applyMethod: fields.text({ label: 'Apply Method' }),
        status: fields.select({
          label: 'Open / Closed',
          options: [
            { label: 'Open', value: 'open' },
            { label: 'Closed', value: 'closed' },
          ],
          defaultValue: 'open',
        }),
        isFixture: fields.checkbox({ label: 'Development Fixture', defaultValue: false }),
        published: fields.checkbox({ label: 'Published', defaultValue: false }),
        publishDate: fields.date({ label: 'Publish Date' }),
      },
    }),

    pages: collection({
      label: 'Pages',
      slugField: 'title',
      path: 'content/pages/*',
      columns: ['title', 'type', 'published'],
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            validation: { isRequired: true },
          },
        }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Standard', value: 'standard' },
            { label: 'Legal', value: 'legal' },
          ],
          defaultValue: 'standard',
        }),
        seo: fields.object(
          {
            title: fields.text({ label: 'SEO Title' }),
            description: fields.text({ label: 'SEO Description', multiline: true }),
            ogImage: fields.object(
              {
                image: fields.image({
                  label: 'OG Image',
                  directory: 'public/images/seo',
                  publicPath: '/images/seo/',
                }),
                alt: fields.text({ label: 'OG Image Alt Text' }),
              },
              { label: 'OG Image' },
            ),
          },
          { label: 'SEO' },
        ),
        layout: fields.blocks(pageBlocks, {
          label: 'Layout Blocks',
        }),
        published: fields.checkbox({ label: 'Published', defaultValue: false }),
        publishDate: fields.date({ label: 'Publish Date' }),
      },
    }),
  },

  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'content/settings/site-settings',
      schema: {
        legalCompanyName: fields.text({ label: 'Legal Company Name' }),
        publicLocation: fields.text({ label: 'Public Location' }),
        registeredAddress: fields.text({
          label: 'Registered Address',
          multiline: true,
        }),
        businessEmail: fields.text({ label: 'Business Email' }),
        phone: fields.text({ label: 'Primary 24/7 Phone' }),
        additionalPhones: fields.array(fields.text({ label: 'Phone Number' }), {
          label: 'Additional Contact Numbers',
          itemLabel: (props) => props.value || 'Phone',
        }),
        registrationNumbers: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', validation: { isRequired: true } }),
            value: fields.text({ label: 'Value', validation: { isRequired: true } }),
          }),
          {
            label: 'Registration Numbers',
            itemLabel: (props) => props.fields.label.value || 'Registration',
          },
        ),
        socialLinks: fields.array(
          fields.object({
            platform: fields.text({ label: 'Platform', validation: { isRequired: true } }),
            url: fields.url({ label: 'URL', validation: { isRequired: true } }),
          }),
          {
            label: 'Social Links',
            itemLabel: (props) => props.fields.platform.value || 'Social Link',
          },
        ),
        annualProjectTarget: fields.integer({
          label: 'Annual Project Target',
          defaultValue: 50,
          validation: { min: 0 },
        }),
        annualTargetYear: fields.integer({
          label: 'Annual Target Year',
          validation: { min: 2020, max: 2100 },
        }),
        showUnassignedRoadmapSlots: fields.checkbox({
          label: 'Show unassigned roadmap slots (OG-001..OG-050)',
          description: 'When enabled, unassigned codes show as quiet reserved slots; when disabled, they are hidden.',
          defaultValue: true,
        }),
        defaultSeo: fields.object(
          {
            title: fields.text({ label: 'Default SEO Title' }),
            description: fields.text({
              label: 'Default SEO Description',
              multiline: true,
            }),
            ogImage: fields.object(
              {
                image: fields.image({
                  label: 'Default OG Image',
                  directory: 'public/images/seo',
                  publicPath: '/images/seo/',
                }),
                alt: fields.text({ label: 'Default OG Image Alt Text' }),
              },
              { label: 'Default OG Image' },
            ),
          },
          { label: 'Default SEO' },
        ),
      },
    }),

    navigation: singleton({
      label: 'Navigation',
      path: 'content/settings/navigation',
      schema: {
        includeVerticals: fields.checkbox({
          label: 'Automatically include verticals in header navigation',
          defaultValue: true,
        }),
        items: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', validation: { isRequired: true } }),
            href: fields.text({ label: 'Href', validation: { isRequired: true } }),
            openInNewTab: fields.checkbox({
              label: 'Open in new tab',
              defaultValue: false,
            }),
          }),
          {
            label: 'Navigation Links',
            itemLabel: (props) => props.fields.label.value || 'Link',
          },
        ),
      },
    }),

    footer: singleton({
      label: 'Footer',
      path: 'content/settings/footer',
      schema: {
        columns: fields.array(
          fields.object({
            heading: fields.text({ label: 'Column Heading', validation: { isRequired: true } }),
            links: fields.array(
              fields.object({
                label: fields.text({ label: 'Label', validation: { isRequired: true } }),
                href: fields.text({ label: 'Href', validation: { isRequired: true } }),
              }),
              {
                label: 'Links',
                itemLabel: (props) => props.fields.label.value || 'Link',
              },
            ),
          }),
          {
            label: 'Footer Columns',
            itemLabel: (props) => props.fields.heading.value || 'Column',
          },
        ),
        legalNote: fields.text({ label: 'Legal Note' }),
      },
    }),

    redirects: singleton({
      label: 'Redirects',
      path: 'content/settings/redirects',
      schema: {
        items: fields.array(
          fields.object({
            from: fields.text({ label: 'From path', validation: { isRequired: true } }),
            to: fields.text({ label: 'To path or URL', validation: { isRequired: true } }),
            type: fields.select({
              label: 'Status Code',
              options: [
                { label: '301 Permanent', value: '301' },
                { label: '302 Temporary', value: '302' },
              ],
              defaultValue: '301',
            }),
            active: fields.checkbox({ label: 'Active', defaultValue: true }),
          }),
          {
            label: 'Redirect Rules',
            itemLabel: (props) => props.fields.from.value || 'Redirect',
          },
        ),
      },
    }),
  },
})
