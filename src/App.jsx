import { useEffect, useMemo, useState } from 'react'
import { BottomNav, Footer, Header, MoreSheet, SearchModal } from './components/Chrome.jsx'
import {
  IconArrow, IconChevronLeft, IconChevronRight, IconExternal,
  IconGithub, IconLinkedin, IconMail, IconSearch, IconShare,
} from './components/Icons.jsx'
import { profile } from './data/profile.js'
import { projectCategories, projects, research, stack, trackTabs } from './data/projects.js'
import { ui } from './data/ui.js'
import { MarkdownBody } from './lib/markdown.jsx'
import { formatPostDate, getAllPosts, getPostBySlug } from './lib/posts.js'
import { useRouter, withBase } from './lib/router.js'

function readPref(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}

function savePref(key, val) {
  try { localStorage.setItem(key, val) } catch {}
}

function HomePage({ lang, navigate, onQuickSearch, t }) {
  const posts = useMemo(() => getAllPosts(), [])
  const [cat, setCat] = useState('all')
  const [viewAll, setViewAll] = useState(false)
  const [slide, setSlide] = useState(0)
  const [trackKey, setTrackKey] = useState('ai')
  const [inlineQuery, setInlineQuery] = useState('')

  const filteredProjects = useMemo(
    () => (cat === 'all' ? projects : projects.filter((p) => p.category === cat)),
    [cat]
  )

  useEffect(() => { setSlide(0) }, [cat])

  const activeProj = filteredProjects[slide] || filteredProjects[0]
  const totalSlides = filteredProjects.length
  const pad2 = (n) => String(n).padStart(2, '0')
  const activeTrack = trackTabs.find((x) => x.key === trackKey) || trackTabs[0]

  const goPrev = () => setSlide((s) => (s - 1 + totalSlides) % totalSlides)
  const goNext = () => setSlide((s) => (s + 1) % totalSlides)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    onQuickSearch(inlineQuery)
  }

  return (
    <main>
      {/* Hero with Arabic/English quote */}
      <section className="hero">
        <div className="container hero-inner">
          <span className="mono hero-whoami">{t.hero.whoami}</span>

          <blockquote className="hero-quote">
            <p>{profile.heroQuote.text[lang]}</p>
            <cite>— {profile.heroQuote.author[lang]}</cite>
          </blockquote>

          <div className="hero-identity">
            <h1>{lang === 'ar' ? profile.brand.arFull : profile.brand.enFull}</h1>
            <span className="mono hero-role">{profile.role[lang]}</span>
            <p>{profile.bio[lang]}</p>
          </div>

          <div className="hero-ctas">
            <button type="button" className="dot-pill" onClick={() => navigate('/', 'projects')}>
              <span>{t.hero.primaryCta}</span>
              <span className="dot-line" aria-hidden="true" />
            </button>
          </div>

          <div className="hero-stack-strip" aria-label="Tech stack">
            {stack.map((tech) => (
              <span key={tech} className="stack-item">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Mission transition banner */}
      <section className="mission-banner">
        <div className="container">
          <div className="mission-label">{profile.mission.label[lang]}</div>
          <h2 className="mission-title">{profile.mission.headline[lang]}</h2>
          <button type="button" className="mission-btn" onClick={() => navigate('/', 'contact')}>
            <span>{t.missionCta}</span>
            <span className="dot-line" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>{t.projects.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-desc">{t.projects.desc}</p>

          <button type="button" className="pill-white" onClick={() => setViewAll((v) => !v)}>
            {viewAll ? t.projects.showSlider : `${t.projects.showAll} (${projects.length})`}
          </button>

          <div className="chip-row">
            {projectCategories.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`chip ${cat === c.key ? 'active' : ''}`}
                onClick={() => setCat(c.key)}
              >
                {c.label[lang]}
              </button>
            ))}
          </div>

          {!viewAll && activeProj ? (
            <div>
              <article className="carousel-card">
                <span className="card-tag">{activeProj.tag}</span>
                <h3 className="card-title">{activeProj.name[lang]}</h3>
                <p className="card-desc">{activeProj.desc[lang]}</p>
                <div className="card-footer">
                  {activeProj.url !== '#' ? (
                    <a className="pill-white" href={activeProj.url} target="_blank" rel="noopener noreferrer">
                      <span>{t.projects.openCode}</span>
                      <IconExternal height="{15}" width="{15}"/>
                    </a>
                  ) : (
                    <span className="pill-outline" style={{ opacity: 0.65, cursor: 'default' }}>
                      {t.projects.comingSoon}
                    </span>
                  )}
                </div>
              </article>

              <div className="carousel-controls">
                <div className="carousel-arrows">
                  <button type="button" className="icon-circle" onClick={goPrev} aria-label={t.projects.prev}>
                    {lang === 'ar' ? <IconChevronRight height="{18}" width="{18}"/> : <IconChevronLeft height="{18}" width="{18}"/>}
                  </button>
                  <button type="button" className="icon-circle" onClick={goNext} aria-label={t.projects.next}>
                    {lang === 'ar' ? <IconChevronLeft height="{18}" width="{18}"/> : <IconChevronRight height="{18}" width="{18}"/>}
                  </button>
                </div>
                <div className="carousel-progress" aria-hidden="true">
                  <span style={{ width: `${((slide + 1) / totalSlides) * 100}%` }} />
                </div>
                <span className="mono carousel-count">{pad2(slide + 1)} / {pad2(totalSlides)}</span>
              </div>
            </div>
          ) : (
            <div className="grid-cards">
              {filteredProjects.map((p) => {
                const isLive = p.url !== '#'
                const inner = (
                  <>
                    <span className="card-tag">{p.tag}</span>
                    <h3 className="card-title">{p.name[lang]}</h3>
                    <p className="card-desc">{p.desc[lang]}</p>
                    <span className={`card-link-hint ${isLive ? '' : 'muted'}`}>
                      {isLive ? (
                        <><span>{t.projects.openCode}</span><IconExternal height="{13}" width="{13}"/></>
                      ) : (
                        t.projects.comingSoon
                      )}
                    </span>
                  </>
                )
                return isLive ? (
                  <a key={p.id} className="project-card" href={p.url} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <article key={p.id} className="project-card">{inner}</article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Stats + Live GitHub SVGs */}
      <section className="section section-alt">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>{t.stats.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.stats.title}</h2>
          <p className="section-desc">{t.stats.desc}</p>

          <div className="stats-row">
            <div className="stat-tile">
              <div className="stat-num">{projects.length}</div>
              <div className="stat-label">{t.stats.projectsCount}</div>
            </div>
            <div className="stat-tile">
              <div className="stat-num">{research.length}</div>
              <div className="stat-label">{t.stats.researchCount}</div>
            </div>
            <div className="stat-tile">
              <div className="stat-num">{posts.length}</div>
              <div className="stat-label">{t.stats.postsCount}</div>
            </div>
          </div>

          <div className="gh-stats-grid">
            <div className="gh-stat-box">
              <img src={withBase('/github-stats/overview.svg')} alt={t.stats.ghOverviewAlt} loading="lazy" />
            </div>
            <div className="gh-stat-box">
              <img src={withBase('/github-stats/languages.svg')} alt={t.stats.ghLangsAlt} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Search Spotlight + Blog Preview */}
      <section className="section geo-pattern">
        <div className="container">
          <div className="search-box-panel" style={{ marginBottom: 44 }}>
            <div className="search-box-head">
              <IconSearch height="{18}" width="{18}"/>
              <span>{t.search.boxTitle}</span>
            </div>
            <form className="search-pill-form" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                placeholder={t.search.placeholder}
              />
              <button type="submit" className="search-pill-btn" aria-label={t.nav.search}>
                <IconSearch height="{18}" width="{18}"/>
              </button>
            </form>
            <button type="button" className="pill-white" onClick={() => navigate('/blog')}>
              <span>{t.search.browseAllBlog}</span>
              <IconArrow height="{16}" width="{16}"/>
            </button>
          </div>

          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>{t.blog.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.blog.title}</h2>
          <p className="section-desc">{t.blog.desc}</p>

          <button type="button" className="pill-outline" style={{ marginBottom: 24 }} onClick={() => navigate('/blog')}>
            {t.blog.allPosts(posts.length)}
          </button>

          <div className="grid-cards">
            {posts.slice(0, 3).map((post) => {
              const inner = (
                <>
                  <div className="blog-meta">
                    <span className="lang-badge">{post.lang.toUpperCase()}</span>
                    <span>{post.category}</span>
                    <span>· {t.blog.minRead(post.readingTime)}</span>
                  </div>
                  <h3 className="card-title">{post.title}</h3>
                  <p className="card-desc">{post.excerpt}</p>
                  <span className="card-link-hint">
                    <span>{post.externalUrl ? t.blog.external : t.blog.readArticle}</span>
                    {post.externalUrl ? <IconExternal height="{13}" width="{13}"/> : <IconArrow height="{14}" width="{14}"/>}
                  </span>
                </>
              )
              return post.externalUrl ? (
                <a key={post.slug} className="project-card" href={post.externalUrl} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <button
                  key={post.slug}
                  type="button"
                  className="project-card"
                  style={{ textAlign: 'start', cursor: 'pointer' }}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                >
                  {inner}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="section section-alt">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>{t.research.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.research.title}</h2>
          <div className="grid-cards" style={{ marginTop: 22 }}>
            {research.map((r) => {
              const isLive = r.url !== '#'
              const inner = (
                <>
                  <span className="card-tag">{r.tag[lang]}</span>
                  <h3 className="card-title">{r.name[lang]}</h3>
                  <p className="card-desc">{r.desc[lang]}</p>
                  <span className={`card-link-hint ${isLive ? '' : 'muted'}`}>
                    {isLive ? (
                      <><span>{t.research.openLink}</span><IconExternal height="{13}" width="{13}"/></>
                    ) : (
                      t.research.inProgress
                    )}
                  </span>
                </>
              )
              return isLive ? (
                <a key={r.id} className="project-card" href={r.url} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <article key={r.id} className="project-card">{inner}</article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Track */}
      <section id="track" className="section">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>{t.track.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.track.title}</h2>

          <div className="chip-row">
            {trackTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`chip ${trackKey === tab.key ? 'active' : ''}`}
                onClick={() => setTrackKey(tab.key)}
              >
                {tab.label[lang]}
              </button>
            ))}
          </div>

          <div className="track-panel">
            {activeTrack.items[lang].map((item, idx) => (
              <div key={idx} className="track-row">
                <span className="track-bullet">▸</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Freelance & Contact */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="freelance-bar" style={{ marginBottom: 42 }}>
            <div>
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                <span>{t.freelance.eyebrow}</span>
              </div>
              <p style={{ fontSize: 17, fontWeight: 800 }}>{profile.freelanceHeadline[lang]}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {profile.freelance.map((f) =>
                f.url !== '#' ? (
                  <a key={f.name} className="chip" href={f.url} target="_blank" rel="noopener noreferrer">
                    {f.name}
                  </a>
                ) : (
                  <span key={f.name} className="chip">{f.name}</span>
                )
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', paddingTop: 18, borderTop: '1px solid var(--line)' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span>{t.contact.eyebrow}</span>
            </div>
            <h2 className="section-title">{t.contact.title}</h2>
            <div className="hero-ctas" style={{ marginTop: 22 }}>
              <a className="pill-accent" href={profile.socials.email}>
                <IconMail height="{16}" width="{16}"/>
                <span>{t.contact.email}</span>
              </a>
              <a className="pill-outline" href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                <IconGithub height="{16}" width="{16}"/>
                <span>GitHub</span>
              </a>
              <a className="pill-outline" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <IconLinkedin height="{16}" width="{16}"/>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function BlogListPage({ lang, navigate, t }) {
  const posts = useMemo(() => getAllPosts(), [])
  const [langFilter, setLangFilter] = useState('all')

  const filtered = posts.filter((p) => langFilter === 'all' || p.lang === langFilter)

  return (
    <main className="section geo-pattern" style={{ minHeight: '70vh' }}>
      <div className="container">
        <div className="eyebrow">
          <span className="eyebrow-rule" />
          <span>{t.blog.eyebrow}</span>
        </div>
        <h1 className="section-title">{t.blog.title}</h1>
        <p className="section-desc">{t.blog.desc}</p>

        <div className="chip-row">
          {[
            { k: 'all', label: t.blog.filterAll },
            { k: 'ar', label: t.blog.filterAr },
            { k: 'en', label: t.blog.filterEn },
          ].map((item) => (
            <button
              key={item.k}
              type="button"
              className={`chip ${langFilter === item.k ? 'active' : ''}`}
              onClick={() => setLangFilter(item.k)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: 'var(--sub)' }}>{t.blog.noPosts}</p>
        ) : (
          <div className="grid-cards">
            {filtered.map((post) => {
              const inner = (
                <>
                  <div className="blog-meta">
                    <span className="lang-badge">{post.lang.toUpperCase()}</span>
                    <span>{post.category}</span>
                    <span>· {formatPostDate(post.date, lang)}</span>
                    <span>· {t.blog.minRead(post.readingTime)}</span>
                  </div>
                  <h2 className="card-title">{post.title}</h2>
                  <p className="card-desc">{post.excerpt}</p>
                  <span className="card-link-hint">
                    <span>{post.externalUrl ? t.blog.external : t.blog.readArticle}</span>
                    {post.externalUrl ? <IconExternal height="{13}" width="{13}"/> : <IconArrow height="{14}" width="{14}"/>}
                  </span>
                </>
              )
              return post.externalUrl ? (
                <a key={post.slug} className="project-card" href={post.externalUrl} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <button
                  key={post.slug}
                  type="button"
                  className="project-card"
                  style={{ textAlign: 'start', cursor: 'pointer' }}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                >
                  {inner}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}

function BlogPostPage({ slug, lang, navigate, t }) {
  const post = getPostBySlug(slug)
  const [copied, setCopied] = useState(false)

  if (!post) return <NotFoundPage navigate="{navigate}" t="{t}"/>

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <main className="container">
      <article className="article-wrap" dir={post.lang === 'ar' ? 'rtl' : 'ltr'} lang={post.lang}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <button type="button" className="pill-outline" onClick={() => navigate('/blog')}>
            {t.blog.backToBlog}
          </button>
          <button type="button" className="pill-outline" onClick={share}>
            <IconShare height="{15}" width="{15}"/>
            <span>{copied ? t.blog.copied : t.blog.copyLink}</span>
          </button>
        </div>

        <header className="article-header">
          <div className="blog-meta">
            <span className="lang-badge">{post.lang.toUpperCase()}</span>
            <span>{post.category}</span>
            <span>· {formatPostDate(post.date, post.lang)}</span>
            <span>· {t.blog.minRead(post.readingTime)}</span>
          </div>
          <h1>{post.title}</h1>
          {post.excerpt && <p style={{ color: 'var(--sub)', fontSize: 16 }}>{post.excerpt}</p>}
        </header>

        <MarkdownBody content="{post.body}" copiedLabel="{t.blog.codeCopied}" copyLabel="{t.blog.copyCode}"/>
      </article>
    </main>
  )
}

function NotFoundPage({ navigate, t }) {
  return (
    <main className="container" style={{ paddingBlock: 96, textAlign: 'center' }}>
      <h1 className="section-title">{t.notFound.title}</h1>
      <p className="section-desc" style={{ marginInline: 'auto' }}>{t.notFound.desc}</p>
      <button type="button" className="pill-white" onClick={() => navigate('/')}>
        {t.notFound.back}
      </button>
    </main>
  )
}

export default function App() {
  const { route, navigate } = useRouter()
  const [dark, setDark] = useState(() => readPref('site-theme', 'dark') !== 'light')
  const [lang, setLang] = useState(() => (readPref('site-lang', 'ar') === 'en' ? 'en' : 'ar'))
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchSeed, setSearchSeed] = useState('')
  const [moreOpen, setMoreOpen] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [installNote, setInstallNote] = useState(false)

  const posts = useMemo(() => getAllPosts(), [])
  const t = ui[lang]

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    savePref('site-theme', dark ? 'dark' : 'light')
    savePref('site-lang', lang)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#08141A' : '#F2F7F9')
  }, [dark, lang])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchSeed('')
        setSearchOpen(true)
      }
    }
    const onPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('beforeinstallprompt', onPrompt)
    }
  }, [])

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      await deferredPrompt.userChoice.catch(() => {})
      setDeferredPrompt(null)
      setInstallNote(false)
    } else {
      setInstallNote(true)
    }
  }

  const openSearch = (seed = '') => {
    setSearchSeed(typeof seed === 'string' ? seed : '')
    setSearchOpen(true)
  }

  let view
  if (route === '/') {
    view = <HomePage lang="{lang}" navigate="{navigate}" onQuickSearch="{openSearch}" t="{t}"/>
  } else if (route === '/blog') {
    view = <BlogListPage lang="{lang}" navigate="{navigate}" t="{t}"/>
  } else if (route.startsWith('/blog/')) {
    const slug = decodeURIComponent(route.slice('/blog/'.length))
    view = <BlogPostPage lang="{lang}" navigate="{navigate}" slug="{slug}" t="{t}"/>
  } else {
    view = <NotFoundPage navigate="{navigate}" t="{t}"/>
  }

  return (
    <>
      <Header dark="{dark}" lang="{lang}" navigate="{navigate}" onOpenSearch="{()" route="{route}" setDark="{setDark}" setLang="{setLang}"> openSearch('')}
        t={t}
      />

      {view}

      <Footer lang="{lang}" navigate="{navigate}" onOpenSearch="{()"> openSearch('')}
        onInstall={handleInstall}
        installNote={installNote}
        t={t}
      />

      <BottomNav navigate="{navigate}" onOpenSearch="{()" route="{route}"> openSearch('')}
        onOpenMore={() => setMoreOpen(true)}
        t={t}
      />

      <SearchModal initialQuery="{searchSeed}" onClose="{()" open="{searchOpen}"> setSearchOpen(false)}
        projects={projects}
        posts={posts}
        lang={lang}
        navigate={navigate}
        t={t}
      />

      <MoreSheet onClose="{()" open="{moreOpen}"> setMoreOpen(false)}
        navigate={navigate}
        onInstall={handleInstall}
        t={t}
      />
    </>
  )
}
