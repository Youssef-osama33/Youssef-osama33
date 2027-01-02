import fs from 'node:fs'
import path from 'node:path'
import { parseFrontmatter } from '../src/lib/frontmatter.js'

const SITE_ORIGIN = 'https://youssef-osama33.github.io/Youssef-osama33'
const DIST = path.resolve('dist')
const STATS_SRC = path.resolve('github-stats')
const POSTS_SRC = path.resolve('src/content/posts')

const escXml = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

const escHtml = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function copyStats() {
  if (!fs.existsSync(STATS_SRC)) return
  const target = path.join(DIST, 'github-stats')
  fs.mkdirSync(target, { recursive: true })
  for (const file of fs.readdirSync(STATS_SRC)) {
    if (file.endsWith('.svg')) {
      fs.copyFileSync(path.join(STATS_SRC, file), path.join(target, file))
    }
  }
}

function readPosts() {
  if (!fs.existsSync(POSTS_SRC)) return []
  return fs
    .readdirSync(POSTS_SRC)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_SRC, file), 'utf8')
      const { meta, body } = parseFrontmatter(raw)
      return {
        slug: file.replace(/\.md$/, ''),
        title: meta.title || file.replace(/\.md$/, ''),
        excerpt: meta.excerpt || body.replace(/[#*`>]/g, '').trim().slice(0, 160),
        date: meta.date || '2027-01-01',
        lang: meta.lang === 'en' ? 'en' : 'ar',
        category: meta.category || 'Notes',
        externalUrl: meta.externalUrl || '',
        draft: String(meta.draft).toLowerCase() === 'true',
      }
    })
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

function injectMeta(baseHtml, { title, desc, url, lang }) {
  const dir = lang === 'en' ? 'ltr' : 'rtl'
  return baseHtml
    .replace(/<html[^>]*>/i, () => `<html lang="${lang}" dir="${dir}" data-theme="dark">`)
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      () => `<meta name="description" content="${escHtml(desc)}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:title" content="${escHtml(title)}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:description" content="${escHtml(desc)}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:url" content="${escHtml(url)}" />`
    )
}

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run vite build first.')
  process.exit(1)
}

copyStats()
const posts = readPosts()
const baseHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

// 404 fallback for SPA routes on GitHub Pages
fs.writeFileSync(path.join(DIST, '404.html'), baseHtml, 'utf8')

// Blog index page
const blogIndexDir = path.join(DIST, 'blog')
fs.mkdirSync(blogIndexDir, { recursive: true })
fs.writeFileSync(
  path.join(blogIndexDir, 'index.html'),
  injectMeta(baseHtml, {
    title: 'المدونة | يوسف أسامة — Blog',
    desc: 'مقالات وملاحظات تقنية في الذكاء الاصطناعي، البرمجيات، والبحث.',
    url: `${SITE_ORIGIN}/blog/`,
    lang: 'ar',
  }),
  'utf8'
)

// Individual post pages with real OG tags
for (const p of posts) {
  const dir = path.join(DIST, 'blog', p.slug)
  fs.mkdirSync(dir, { recursive: true })
  const url = `${SITE_ORIGIN}/blog/${encodeURIComponent(p.slug)}/`
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    injectMeta(baseHtml, {
      title: `${p.title} | Youssef Osama`,
      desc: p.excerpt,
      url,
      lang: p.lang,
    }),
    'utf8'
  )
}

// RSS 2.0 feed
const rssItems = posts
  .map((p) => {
    const link = p.externalUrl || `${SITE_ORIGIN}/blog/${encodeURIComponent(p.slug)}/`
    const pubDate = new Date(p.date).toUTCString()
    return `    <item>
      <title>${escXml(p.title)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <description>${escXml(p.excerpt)}</description>
      <category>${escXml(p.category)}</category>
      <pubDate>${pubDate === 'Invalid Date' ? new Date().toUTCString() : pubDate}</pubDate>
    </item>`
  })
  .join('\n')

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>يوسف أسامة | Youssef Osama — Blog</title>
    <link>${SITE_ORIGIN}/blog/</link>
    <description>مقالات تقنية وملاحظات بحثية في الذكاء الاصطناعي وهندسة البرمجيات.</description>
    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST, 'rss.xml'), rss, 'utf8')

// Sitemap
const urls = [
  `${SITE_ORIGIN}/`,
  `${SITE_ORIGIN}/blog/`,
  ...posts.map((p) => `${SITE_ORIGIN}/blog/${encodeURIComponent(p.slug)}/`),
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${escXml(u)}</loc></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8')
console.log(`postbuild complete: ${posts.length} posts indexed, stats copied.`)
