import { useLayoutEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience, { Skills } from './components/Experience'
import Works, { Detail } from './components/Works'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { pages, notFound } from './pages'
import { PageContext } from './locale'

function restorePosition() {
  const state = history.state
  const card = state?.card && document.getElementById(state.card)
  if (card) {
    card.focus({ preventScroll: true })
    window.scrollTo(0, state.y)
    history.replaceState(null, '')
  } else if (location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }
}

const sections = {
  home: () => <><Hero /><About preview /><Works preview /></>,
  about: About, projects: Works, skills: Skills,
  experience: Experience, contact: Contact, detail: Detail,
  error: () => <div className="wrap page error">
    <p className="eyebrow">404</p><h1>Page not found.</h1>
    <a className="button primary" href="/projects">Back to projects</a>
  </div>,
}

export default function App({ pathname }) {
  const page = pages.get(pathname.replace(/\/$/, '') || '/') || notFound
  const Content = sections[page.key]

  useLayoutEffect(() => {
    // Keep links from the previous single-page version working.
    if (page.key === 'home') {
      const old = { '#keahlian': 'skills', '#pengalaman': 'experience', '#kontak': 'contact' }[location.hash]
      if (old) return location.replace(page.urls[old])
      if (new URLSearchParams(location.search).has('kategori')) {
        return location.replace(page.urls.projects + location.search)
      }
    }
    function onShow(event) {
      if (event.persisted && history.state?.card) restorePosition()
    }
    const frame = requestAnimationFrame(restorePosition)
    window.addEventListener('pageshow', onShow)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pageshow', onShow)
    }
  }, [page])

  return <PageContext.Provider value={page}>
    <Header />
    <main id="utama" tabIndex="-1"><Content /></main>
    <Footer />
  </PageContext.Provider>
}
