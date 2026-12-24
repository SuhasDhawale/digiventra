import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema.extend({
        category: z.enum([
          'Digital Marketing',
          'Social Media',
          'SEO',
          'Website Development',
          'Advertising',
          'Influencer Marketing',
        ]),
        author: z.string().default('Digiventra Team'),
        readingMinutes: z.number().int().min(1).default(5),
        featured: z.boolean().default(false),
      }),
    }),
    portfolio: defineCollection({
      label: 'Portfolio',
      schema: defaultSchema.extend({
        client: z.string().min(1),
        category: z.enum([
          'Website Development',
          'Social Media Marketing',
          'Branding',
          'SEO',
          'Advertising',
          'Influencer Campaigns',
        ]),
        isDemo: z.boolean().default(true),
        services: fields.tags().optional(),
        challenge: fields.textarea(),
        solution: fields.textarea(),
        result: fields.textarea(),
        featured: z.boolean().default(false),
      }),
    }),
  },
})
