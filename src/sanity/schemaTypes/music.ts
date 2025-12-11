export default {
  name: 'music',
  title: 'My Music',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Track Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'audioUrl',
      title: 'Audio URL (SoundCloud, Spotify, etc)',
      type: 'url',
    },
    {
      name: 'date',
      title: 'Release Date',
      type: 'datetime',
    },
  ],
}