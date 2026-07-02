import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'catalog',
  title: 'Kataloglar',
  type: 'document',
  fields: [
    defineField({
      name: 'titleTR',
      title: 'Başlık (Türkçe)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEN',
      title: 'Başlık (English)',
      type: 'string',
    }),
    defineField({
      name: 'titleRU',
      title: 'Başlık (Русский)',
      type: 'string',
    }),
    defineField({
      name: 'descriptionTR',
      title: 'Açıklama (Türkçe)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'descriptionEN',
      title: 'Açıklama (English)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'descriptionRU',
      title: 'Açıklama (Русский)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'coverImage',
      title: 'Kapak Görseli',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'catalogFile',
      title: 'Katalog Dosyası (PDF)',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    }),
    defineField({
      name: 'order',
      title: 'Sıralama',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Sıralama',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'titleTR',
      media: 'coverImage',
    },
  },
})
