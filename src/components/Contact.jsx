import { useRef, useState } from 'react'
import { Copy, Mail, Github, Check } from 'lucide-react'
import { usePage } from '../locale'
import Cv from './Cv'

export default function Contact() {
  const { t, bio: profile } = usePage()
  const copied = t('Email copied', 'Email tersalin')
  const [message, setMessage] = useState('')
  const email = useRef(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage(copied)
    } catch {
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.selectAllChildren(email.current)
      setMessage(t('Please copy this address manually', 'Silakan salin alamat ini secara manual'))
    }
  }

  return <section className="wrap page" id="kontak">
    <h1>{t('Get in touch', 'Hubungi saya')}<span>.</span></h1>
    <p className="summary">{profile.contact}</p>
    <div className="email">
      <span ref={email}>{profile.email}</span>
      <button onClick={copy} aria-label={t('Copy email', 'Salin email')} title={t('Copy email', 'Salin email')}>
        {message === copied ? <Check /> : <Copy />}
      </button>
    </div>
    <p role="status">{message}</p>
    <div className="actions">
      <a className="button primary" href={'mailto:' + profile.email}><Mail /> {t('Send email', 'Kirim email')}</a>
      <a className="button" href={profile.github}><Github /> {t('Open GitHub', 'Buka GitHub')}</a>
      <Cv />
    </div>
  </section>
}
