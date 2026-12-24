import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublished<C extends 'blog' | 'portfolio'>(collection: C) {
  const entries = await cms.getEntries(collection)
  return entries
    .filter((e) => e.data.status === 'published')
    .sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
}
