import { useCallback, useEffect, useState } from 'react'

export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '')

export function withBase(path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${BASE_PATH}${clean}`
}

export function getRoutePath() {
  const raw = window.location.pathname || '/'
  let rel = BASE_PATH && raw.startsWith(BASE_PATH) ? raw.slice(BASE_PATH.length) : raw
  if (!rel.startsWith('/')) rel = `/${rel}`
  if (rel.length > 1) rel = rel.replace(/\/+$/, '')
  return rel || '/'
}

export function useRouter() {
  const [route, setRoute] = useState(() => getRoutePath())

  useEffect(() => {
    const onPop = () => setRoute(getRoutePath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to, sectionId = null) => {
    const normalized = to.length > 1 ? to.replace(/\/+$/, '') : to
    const full = withBase(normalized === '/' ? '/' : `${normalized}/`)
    if (window.location.pathname !== full) {
      window.history.pushState({}, '', full)
    }
    setRoute(normalized || '/')

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return { route, navigate }
}
