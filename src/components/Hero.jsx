import { ArrowDown, MapPin } from 'lucide-react'
import { usePage } from '../locale'
import Cv from './Cv'

export function Portrait() {
  const { bio } = usePage()
  return <div className="portrait">
    <div className="photo">
      <img width="960" height="1280" src="/reyhan.jpeg" alt={bio.name} fetchPriority="high" />
    </div>
    <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">
      <path fill="currentColor" d="M34 6C37 34 40 38 67 42 40 45 37 49 34 78 31 49 28 45 1 42 28 38 31 34 34 6ZM65 0Q66 14 79 15 66 16 65 30 64 16 51 15 64 14 65 0Z" />
    </svg>
    <div className="location"><MapPin /> Kediri, Indonesia</div>
  </div>
}

export default function Hero() {
  const { t, bio } = usePage()
  return <section id="beranda" className="hero">
    <div className="wrap hero-inner">
      <div className="identity">
        <p className="eyebrow">{t('Hello, I’m', 'Halo, saya')}</p>
        <h1>{bio.name}<span>.</span></h1>
        <p className="role">{bio.role}</p>
      </div>
      <Portrait />
      <div className="intro">
        <p className="summary">{bio.summary}</p>
        <div className="actions">
          <a className="button primary" href="#proyek">{t('View projects', 'Lihat proyek')} <ArrowDown /></a>
          <Cv />
        </div>
      </div>
    </div>
  </section>
}
