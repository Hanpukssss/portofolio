import { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowRight, Check, Github, ArrowLeft, Maximize2 } from 'lucide-react'
import { categories } from '../data'
import { usePage } from '../locale'
import Cv from './Cv'

const filters = [...categories, 'live']

function getCategory() {
  if (typeof location === 'undefined') return categories[0]
  const value = new URLSearchParams(location.search).get('kategori')
  return filters.find(item => item.toLowerCase() === value) || categories[0]
}

function matches(project, category) {
  if (category === 'live') return Boolean(project.demoUrl)
  return category === categories[0] || category === project.category
}

function Demo({ project }) {
  const { t } = usePage()
  if (!project.demoUrl) return null
  return <a href={project.demoUrl} className="button demo" target="_blank" rel="noopener noreferrer"
    aria-label={t('Visit website for ' + project.title + ' (new tab)', 'Buka situs ' + project.title + ' (tab baru)')}>
    {t('Visit website', 'Buka situs')} <ArrowUpRight />
  </a>
}

function Picture({ project, detail = false, preview = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) return detail ? <p className="missing">{project.alt}</p> : null
  const { cover, alt } = project
  return <picture>
    {!detail && !preview && <source media="(min-width: 768px)" srcSet={cover + '-portrait.webp'} />}
    <img src={cover + (detail ? '.webp' : '-wide.webp')} alt={alt}
      srcSet={detail
        ? cover + '-small.webp 680w, ' + cover + '.webp 1360w'
        : cover + '-mobile.webp 432w, ' + cover + '-wide.webp 864w'}
      sizes={detail ? '(min-width: 1024px) 580px, (min-width: 840px) 780px, calc(100vw - 40px)'
        : '(min-width: 768px) 570px, calc(100vw - 40px)'}
      fetchPriority={detail ? 'high' : 'auto'}
      width={detail ? 1360 : 864} height={detail ? 900 : 648}
      loading={detail ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
  </picture>
}

function remember(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  history.replaceState({ card: event.currentTarget.id, y: window.scrollY }, '')
}

export default function Works({ preview = false }) {
  const { t, nav, urls, catalog } = usePage()
  const [active, setActive] = useState(preview ? 'live' : getCategory)
  const filtered = catalog.filter(p => matches(p, active))
  const names = { Semua: t('All', 'Semua'), Keamanan: t('Security', 'Keamanan'), live: t('Live sites', 'Situs aktif') }
  const label = category => names[category] || category

  useEffect(() => {
    if (preview) return
    function sync() { setActive(getCategory()) }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [preview])

  useEffect(() => {
    if (!preview && active === categories[0] && new URLSearchParams(location.search).has('kategori')) {
      history.replaceState(history.state, '', urls.projects + location.hash)
    }
  }, [active, preview, urls])

  function select(category) {
    const query = category === categories[0] ? '' : '?kategori=' + category.toLowerCase()
    history.replaceState(null, '', urls.projects + query)
    setActive(category)
  }

  const Title = preview ? 'h3' : 'h2'
  return <section className={preview ? 'wrap block featured' : 'wrap page'} id="proyek">
    {preview ? <div className="section-top">
      <h2>{t('Live projects', 'Proyek web')}<span>.</span></h2>
      <a className="text-link" href={urls.projects}>
        {t('View all ' + catalog.length + ' projects', 'Lihat semua proyek (' + catalog.length + ')')} <ArrowRight />
      </a>
    </div> : <>
      <h1>{nav.projects}<span>.</span></h1>
      <div role="group" aria-label={t('Filter projects', 'Filter proyek')} className="filters">
        {filters.map(category => <button key={category} aria-pressed={active === category} onClick={() => select(category)}>
          {active === category && <Check />} {label(category)} <span>({catalog.filter(p => matches(p, category)).length})</span>
        </button>)}
      </div>
      <p role="status" className="sr">{filtered.length} {t('results for', 'proyek untuk kategori')} {label(active)}</p>
    </>}
    <div className="grid" key={active}>
      {filtered.map(p => <article className="card" key={p.slug}>
        <Picture project={p} preview={preview} />
        <div className="card-content">
          <p className="category">{preview ? p.stack.slice(0, 3).join(' · ') : label(p.category)}</p>
          <Title>{p.title}</Title>
          <div className="links">
            <a className="detail-link" href={p.url} id={'kartu-' + p.slug} onClick={remember}
              aria-label={t('View details for ', 'Lihat detail ') + p.title}>
              {t('View details', 'Lihat detail')} <ArrowRight />
            </a>
            <Demo project={p} />
          </div>
        </div>
      </article>)}
    </div>
    {!filtered.length && <div>
      <p>{t('No projects in this category yet.', 'Belum ada proyek di kategori ini')}</p>
      <button className="button" onClick={() => select(categories[0])}>{t('Show all', 'Tampilkan semua')}</button>
    </div>}
  </section>
}

export function Detail() {
  const { t, urls, project } = usePage()
  function goBack(event) {
    if (!document.referrer || history.length < 2) return
    const from = new URL(document.referrer)
    if (from.origin === location.origin && [urls.home, urls.projects].includes(from.pathname) &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      history.back()
    }
  }

  return <article className="wrap detail">
    <a className="back" href={urls.projects} onClick={goBack}><ArrowLeft /> {t('Back to projects', 'Kembali ke proyek')}</a>
    <div className="detail-top">
      <div>
        <p className="eyebrow">{project.category === 'Keamanan' ? t('Security', 'Keamanan') : project.category}</p>
        <h1>{project.title}</h1>
        <p className="summary">{project.summary}</p>
        <div className="links">
          <Demo project={project} />
          {project.repoUrl && <a className="button" href={project.repoUrl} target="_blank" rel="noopener noreferrer"
            aria-label={t('Source code for ' + project.title + ' (new tab)', 'Kode sumber ' + project.title + ' (tab baru)')}>
            <Github /> {t('Source code', 'Kode sumber')}</a>}
        </div>
        {project.note && <p className="note">{project.note}</p>}
      </div>
      <figure>
        <a className="enlarge" href={project.cover + '.webp'} target="_blank" rel="noopener noreferrer"
          aria-label={t('Enlarge ' + project.title + ' image (new tab)', 'Perbesar gambar ' + project.title + ' (tab baru)')}>
          <Picture project={project} detail /><Maximize2 />
        </a>
        <figcaption>{project.caption}</figcaption>
      </figure>
    </div>
    <div className="detail-body">
      <div>
        <h2>{t('The problem', 'Masalah pengguna')}</h2><p>{project.problem}</p>
        <h2>{t('My role', 'Peran saya')}</h2><p>{project.contribution}</p>
      </div>
      <div>
        <h2>{t('Key features', 'Fitur utama')}</h2>
        <ul>{project.features.map(text => <li key={text}>{text}</li>)}</ul>
        <h2>{t('Technology', 'Teknologi')}</h2>
        <ul className="stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
    <div className="actions">
      <a className="button primary" href={urls.contact}>{t('Contact me', 'Hubungi saya')} <ArrowUpRight /></a>
      <Cv />
    </div>
  </article>
}
