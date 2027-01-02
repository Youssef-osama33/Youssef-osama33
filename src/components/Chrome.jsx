import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile.js'
import { withBase } from '../lib/router.js'
import {
  IconArrow, IconBell, IconBook, IconClose, IconCompass, IconDownload,
  IconGithub, IconGlobe, IconGrid, IconHome, IconLinkedin, IconMail,
  IconMoon, IconRss, IconSearch, IconSun, IconUser,
} from './Icons.jsx'

export function Header({ lang, setLang, dark, setDark, route, navigate, onOpenSearch, t }) {
  const b = profile.brand
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="brand-stack" onClick={() => navigate('/')}>
          <span className="b-top">{lang === 'ar' ? b.arTop : b.enTop}</span>
          <span className="b-bottom">{lang === 'ar' ? b.arBottom : b.enBottom}</span>
        </button>

        <nav className="desktop-nav" aria-label={t.nav.home}>
          <button type="button" className={route === '/' ? 'nav-active' : ''} onClick={() => navigate('/')}>
            {t.nav.home}
          </button>
          <button type="button" onClick={() => navigate('/', 'projects')}>{t.nav.projects}</button>
          <button
            type="button"
            className={route.startsWith('/blog') ? 'nav-active' : ''}
            onClick={() => navigate('/blog')}
          >
            {t.nav.blog}
          </button>
          <button type="button" onClick={() => navigate('/', 'research')}>{t.nav.research}</button>
          <button type="button" onClick={() => navigate('/', 'track')}>{t.nav.track}</button>
          <button type="button" onClick={() => navigate('/', 'contact')}>{t.nav.contact}</button>
        </nav>

        <div className="header-actions">
          <button type="button" className="icon-circle" onClick={onOpenSearch} aria-label={t.nav.search}>
            <IconSearch height="{17}" width="{17}"/>
          </button>
          <button
            type="button"
            className="pill-toggle"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label="Toggle language"
          >
            <IconGlobe height="{15}" width="{15}"/>
            <span>{t.langToggle}</span>
          </button>
          <button
            type="button"
            className="icon-circle"
            onClick={() => setDark(!dark)}
            aria-label={dark ? t.themeDark : t.themeLight}
          >
            {dark ? <IconSun height="{18}" width="{18}"/> : <IconMoon height="{18}" width="{18}"/>}
          </button>
        </div>
      </div>
    </header>
  )
}

export function BottomNav({ route, navigate, onOpenSearch, onOpenMore, t }) {
  const isHome = route === '/'
  const isBlog = route.startsWith('/blog')
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <button type="button" className={`bnav-item ${isHome ? 'active' : ''}`} onClick={() => navigate('/')}>
        <IconHome height="{20}" width="{20}"/>
        <span>{t.nav.home}</span>
      </button>
      <button type="button" className="bnav-item" onClick={() => navigate('/', 'projects')}>
        <IconCompass height="{20}" width="{20}"/>
        <span>{t.nav.projects}</span>
      </button>
      <button type="button" className={`bnav-item ${isBlog ? 'active' : ''}`} onClick={() => navigate('/blog')}>
        <IconBook height="{20}" width="{20}"/>
        <span>{t.nav.blog}</span>
      </button>
      <button type="button" className="bnav-item" onClick={onOpenSearch}>
        <IconSearch height="{20}" width="{20}"/>
        <span>{t.nav.search}</span>
      </button>
      <button type="button" className="bnav-item" onClick={onOpenMore}>
        <IconGrid height="{20}" width="{20}"/>
        <span>{t.nav.more}</span>
      </button>
    </nav>
  )
}

export function MoreSheet({ open, onClose, navigate, onInstall, t }) {
  if (!open) return null
  const go = (to, id) => {
    onClose()
    navigate(to, id)
  }
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <strong>{t.nav.more}</strong>
          <button type="button" className="icon-circle" onClick={onClose} aria-label={t.search.close}>
            <IconClose height="{18}" width="{18}"/>
          </button>
        </div>
        <div className="sheet-links">
          <button type="button" className="sheet-link" onClick={() => go('/', 'research')}>
            <IconCompass height="{17}" width="{17}"/> {t.nav.research}
          </button>
          <button type="button" className="sheet-link" onClick={() => go('/', 'track')}>
            <IconBook height="{17}" width="{17}"/> {t.nav.track}
          </button>
          <button type="button" className="sheet-link" onClick={() => go('/', 'contact')}>
            <IconMail height="{17}" width="{17}"/> {t.nav.contact}
          </button>
          <a className="sheet-link" href={withBase('/rss.xml')} target="_blank" rel="noopener noreferrer">
            <IconRss height="{17}" width="{17}"/> RSS
          </a>
          <a className="sheet-link" href={profile.socials.github} target="_blank" rel="noopener noreferrer">
            <IconGithub height="{17}" width="{17}"/> GitHub
          </a>
          <a className="sheet-link" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
            <IconLinkedin height="{17}" width="{17}"/> LinkedIn
          </a>
        </div>
        <button type="button" className="pill-outline" onClick={onInstall}>
          <IconDownload height="{16}" width="{16}"/> {t.footer.installBtn}
        </button>
      </div>
    </div>
  )
}

export function SearchModal({ open, initialQuery, onClose, projects, posts, lang, navigate, t }) {
  const [query, setQuery] = useState(initialQuery || '')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery(initialQuery || '')
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open, initialQuery])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const q = query.trim().toLowerCase()

  const projHits = q
    ? projects.filter((p) =>
        `${p.name.ar} ${p.name.en} ${p.desc.ar} ${p.desc.en} ${p.tag}`.toLowerCase().includes(q)
      )
    : projects.slice(0, 4)

  const postHits = q
    ? posts.filter((p) =>
        `${p.title} ${p.excerpt} ${p.category} ${p.tags.join(' ')}`.toLowerCase().includes(q)
      )
    : posts.slice(0, 4)

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <strong>{t.search.modalTitle}</strong>
          <button type="button" className="icon-circle" onClick={onClose} aria-label={t.search.close}>
            <IconClose height="{18}" width="{18}"/>
          </button>
        </div>

        <div className="search-pill-form">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
          />
          <span className="search-pill-btn"><IconSearch height="{18}" width="{18}"/></span>
        </div>

        <div className="search-results">
          {!q && <p style={{ fontSize: 12.5, color: 'var(--sub)' }}>{t.search.hint}</p>}

          {postHits.length > 0 && (
            <>
              <div className="search-group-label">{t.search.postsGroup}</div>
              {postHits.map((post) => (
                <button
                  key={post.slug}
                  type="button"
                  className="search-hit"
                  onClick={() => {
                    onClose()
                    if (post.externalUrl) {
                      window.open(post.externalUrl, '_blank', 'noopener,noreferrer')
                    } else {
                      navigate(`/blog/${post.slug}`)
                    }
                  }}
                >
                  <strong>{post.title}</strong>
                  <span>{post.category} · {post.lang.toUpperCase()}</span>
                </button>
              ))}
            </>
          )}

          {projHits.length > 0 && (
            <>
              <div className="search-group-label">{t.search.projectsGroup}</div>
              {projHits.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className="search-hit"
                  onClick={() => {
                    onClose()
                    if (proj.url !== '#') {
                      window.open(proj.url, '_blank', 'noopener,noreferrer')
                    } else {
                      navigate('/', 'projects')
                    }
                  }}
                >
                  <strong>{proj.name[lang]}</strong>
                  <span>{proj.tag}</span>
                </button>
              ))}
            </>
          )}

          {q && projHits.length === 0 && postHits.length === 0 && (
            <p style={{ fontSize: 13.5, color: 'var(--sub)', paddingBlock: 12 }}>{t.search.empty}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function Footer({ lang, navigate, onOpenSearch, onInstall, installNote, t }) {
  const socials = [
    { key: 'github', url: profile.socials.github, icon: <IconGithub height="{18}" width="{18}"/>, label: 'GitHub' },
    { key: 'linkedin', url: profile.socials.linkedin, icon: <IconLinkedin height="{18}" width="{18}"/>, label: 'LinkedIn' },
    { key: 'email', url: profile.socials.email, icon: <IconMail height="{18}" width="{18}"/>, label: 'Email' },
    { key: 'rss', url: withBase('/rss.xml'), icon: <IconRss height="{18}" width="{18}"/>, label: 'RSS' },
  ].filter((s) => s.url && s.url !== '#')

  return (
    <footer className="site-footer geo-pattern">
      <div className="container">
        <div className="footer-brand">
          {lang === 'ar' ? profile.brand.arFull : profile.brand.enFull}
        </div>
        <p className="footer-bio">{profile.bio[lang]}</p>

        <div className="social-row">
          {socials.map((s) => (
            <a
              key={s.key}
              className="icon-circle"
              href={s.url}
              target={s.key === 'email' ? undefined : '_blank'}
              rel={s.key === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <div className="footer-actions">
          <a className="pill-accent" href={withBase('/rss.xml')} target="_blank" rel="noopener noreferrer">
            <IconBell height="{16}" width="{16}"/>
            <span>{t.footer.rssBtn}</span>
          </a>
          <button type="button" className="pill-outline" onClick={onInstall}>
            <IconDownload height="{16}" width="{16}"/>
            <span>{t.footer.installBtn}</span>
          </button>
        </div>
        {installNote && <p className="install-hint">{t.footer.installFallback}</p>}

        <div className="footer-cols">
          <div className="footer-col">
            <h3>{t.footer.colContent}</h3>
            <ul>
              <li><button type="button" onClick={() => navigate('/blog')}><IconBook height="{15}" width="{15}"/> {t.nav.blog}</button></li>
              <li><button type="button" onClick={() => navigate('/', 'research')}><IconCompass height="{15}" width="{15}"/> {t.nav.research}</button></li>
              <li><a href={withBase('/rss.xml')} target="_blank" rel="noopener noreferrer"><IconRss height="{15}" width="{15}"/> RSS</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>{t.footer.colAbout}</h3>
            <ul>
              <li><button type="button" onClick={() => navigate('/')}><IconUser height="{15}" width="{15}"/> {t.footer.aboutMe}</button></li>
              <li><button type="button" onClick={() => navigate('/', 'track')}><IconCompass height="{15}" width="{15}"/> {t.nav.track}</button></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>{t.footer.colProjects}</h3>
            <ul>
              <li><a href="[https://github.com/Youssef-osama33/Quran](https://github.com/Youssef-osama33/Quran)" target="_blank" rel="noopener noreferrer"><IconArrow height="{14}" width="{14}"/> Quran (qiraat-data)</a></li>
              <li><a href="[https://github.com/Youssef-osama33/palestine-ui](https://github.com/Youssef-osama33/palestine-ui)" target="_blank" rel="noopener noreferrer"><IconArrow height="{14}" width="{14}"/> Palestine UI</a></li>
              <li><a href="[https://github.com/Youssef-osama33/invoice-audit-engine](https://github.com/Youssef-osama33/invoice-audit-engine)" target="_blank" rel="noopener noreferrer"><IconArrow height="{14}" width="{14}"/> Invoice Audit Engine</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>{t.footer.colContact}</h3>
            <ul>
              <li><button type="button" onClick={onOpenSearch}><IconSearch height="{15}" width="{15}"/> {t.footer.searchLink}</button></li>
              <li><a href={profile.socials.email}><IconMail height="{15}" width="{15}"/> {t.footer.contactLink}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © {profile.copyrightYear} {lang === 'ar' ? profile.brand.arFull : profile.brand.enFull} · {profile.copyrightNote[lang]}
          </div>
          <div className="footer-watermark" aria-hidden="true">
            {lang === 'ar' ? profile.brand.arFull : profile.brand.enFull}
          </div>
        </div>
      </div>
    </footer>
  )
}
