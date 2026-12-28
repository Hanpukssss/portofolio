import { ArrowUp, Github, Mail } from 'lucide-react'
import { usePage } from '../locale'

export default function Footer() {
  const { t, nav, urls, bio } = usePage()
  return <footer>
    <div className="wrap">
      <span>© {new Date().getFullYear()} {bio.name}</span>
      <a href={urls.contact}>{nav.contact}</a>
      <a href={'mailto:' + bio.email} aria-label="Email"><Mail /></a>
      <a href={bio.github} aria-label="GitHub"><Github /></a>
      <a href="#utama" aria-label={t('Back to top', 'Kembali ke atas')}><ArrowUp /></a>
    </div>
  </footer>
}
