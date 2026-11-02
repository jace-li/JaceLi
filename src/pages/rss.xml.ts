import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { getNotes } from '../lib/notes'
import { site } from '../data/site'

export async function GET(context: APIContext) {
  const notes = await getNotes()
  return rss({
    title: 'Jace Li — Field notes',
    description: site.description,
    site: context.site ?? site.url,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.description,
      link: `/notes/${note.id}/`,
    })),
    customData: '<language>en</language>',
  })
}
