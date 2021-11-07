// First, we must import the schema creator
import createSchema from 'part:@sanity/base/schema-creator'

// Then import schema types from any plugins that might expose them
import schemaTypes from 'all:part:@sanity/base/schema-type'

// Then we give our schema to the builder and provide the result to Sanity
export default createSchema({
  // We name our schema
  name: 'default',
  // Then proceed to concatenate our document type
  // to the ones provided by any plugins that are installed
  types: schemaTypes.concat([
    /* Your types here! */
    {
      name: 'post',
      type: 'document',
      title: 'Post',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'slug',
          title: 'Slug',
          type: 'slug',
          options: {
            source: 'title',
          },
        },
        {
          name: 'content',
          title: 'Content',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'excerpt',
          title: 'Excerpt',
          type: 'string',
        },
        {
          name: 'coverImage',
          title: 'Cover Image',
          type: 'image',
          options: {
            hotspot: true,
          }
        },
        {
          name: 'date',
          title: 'Date',
          type: 'datetime',
        },
        {
          name: 'author',
          title: 'Author',
          type: 'reference',
          to: [{ type: 'author' }],
        },
      ],
    },

    {
      name: 'author',
      type: 'document',
      title: 'Author',
      fields: [
        {
          name: 'name',
          title: 'Name',
          type: 'string',
        },
        {
          name: 'picture',
          title: 'Picture',
          type: 'image',
        },
      ],
    },
    {
      name: 'homePage',
      type: 'document',
      title: 'Home page',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'subtitle',
          title: 'Subtitle',
          type: 'string',
        },
        {
          name: 'mainImage',
          title: 'Main Image',
          type: 'image',
          options: {
            hotspot: true,
          }
        },
        {
          name: 'section1Title',
          title: 'Section 1 title',
          type: 'string',
        },
        {
          name: 'section1Content',
          title: 'Section 1 content',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section2Title',
          title: 'Section 2 title',
          type: 'string',
        },
        {
          name: 'section2Content1',
          title: 'Section 2 content 1',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section2Image1',
          title: 'Section 2 image 1',
          type: 'image',
        },
        {
          name: 'section2Content2',
          title: 'Section 2 content 2',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section2Image2',
          title: 'Section 2 image 2',
          type: 'image',
        },
        {
          name: 'section2Content3',
          title: 'Section 2 content 3',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section2Image3',
          title: 'Section 2 image 3',
          type: 'image',
        },
        {
          name: 'section3Title',
          title: 'Section 3 title',
          type: 'string',
        },
        {
          name: 'section3Content',
          title: 'Section 3 content',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section3Image',
          title: 'Section 3 image',
          type: 'image',
        },
        {
          name: 'section4Title',
          title: 'Section 4 title',
          type: 'string',
        },
        {
          name: 'section4Content',
          title: 'Section 4 content',
          type: 'array',
          of: [{ type: 'block' }],
        },
        {
          name: 'section5Title',
          title: 'Section 5 title',
          type: 'string',
        },
        {
          name: 'section5Content',
          title: 'Section 5 content',
          type: 'array',
          of: [{ type: 'block' }],
        },
      ]
    },

  ]),
})
