import { parseFrontmatter } from './frontmatter.js'

const rawModules = import.meta.glob('/src/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function computeReadingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 190))
}

const allPostsCache = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const slug = filePath.split('/').pop().replace(/\.md$/, '')
    const { meta, body } = parseFrontmatter(raw)
    return {
      slug,
      title: meta.title || slug,
      excerpt: meta.excerpt || body.replace(/[#*`>]/g, '').trim().slice(0, 150),
      date: meta.date || '2027-01-01',
      lang: meta.lang === 'en' ? 'en' : 'ar',
      category: meta.category || (meta.lang === 'en' ? 'Engineering' : 'ملاحظات تقنية'),
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      externalUrl: meta.externalUrl || '',
      draft: String(meta.draft).toLowerCase() === 'true',
      readingTime: computeReadingTime(body),
      body,
    }
  })
  .filter((p) => !p.draft)
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function getAllPosts() {
  return allPostsCache
}

export function getPostBySlug(slug) {
  return allPostsCache.find((p) => p.slug === slug) || null
}

export function formatPostDate(dateStr, uiLang) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return new Intl.DateTimeFormat(uiLang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d)
}
