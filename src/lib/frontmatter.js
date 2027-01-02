export function parseFrontmatter(raw = '') {
  const clean = String(raw).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const match = clean.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: clean }

  const meta = {}
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const colon = trimmed.indexOf(':')
    if (colon === -1) continue
    const key = trimmed.slice(0, colon).trim()
    let val = trimmed.slice(colon + 1).trim()

    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    } else {
      val = val.replace(/^['"]|['"]$/g, '')
      meta[key] = val
    }
  }
  return { meta, body: match[2] }
}
