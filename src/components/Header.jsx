import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { usePage } from '../locale'

function Languages() {
  const { language, alternate, key, t } = usePage()
  function keepFilter(event) {
    if (key === 'projects') event.currentTarget.search = location.search
  }
  return <div className="languages" role="group" aria-label={t('Language', 'Bahasa')}>
    {['en', 'id'].map(code => {
      const name = code === 'en' ? 'English' : 'Bahasa Indonesia'
      return language === code
        ? <span key={code} lang={code} aria-current="true" aria-label={name}>{code}</span>
        : <a key={code} lang={code} hrefLang={code} href={alternate} onClick={keepFilter}
            title={name} aria-label={name}>{code}</a>
    })}
  </div>
}

export default function Header() {
  const { key, t, nav, urls, bio } = usePage()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const current = key === 'detail' ? 'projects' : key
  function escape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }
  return <header onKeyDown={escape} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <a className="skip button primary" href="#utama">{t('Skip navigation', 'Lewati navigasi')}</a>
    <div className="wrap bar">
      <a className="brand" href={urls.home}>
        <img src="/favicon.svg" alt="" width="36" height="36" />
        <span>{bio.name}</span>
      </a>
      <button ref={toggle} className="toggle" aria-label={open ? t('Close menu', 'Tutup menu') : t('Open menu', 'Buka menu')}
        aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="menu" aria-label={t('Main', 'Utama')} className={open ? 'open' : ''}>
        {Object.keys(nav).map(item => <a key={item} className={item === 'contact' ? 'mobile-contact' : ''}
          aria-current={current === item ? 'page' : undefined} href={urls[item]}>{nav[item]}</a>)}
      </nav>
      <Languages />
      <a className="button talk" href={urls.contact}>{t('Contact me', 'Hubungi saya')} <ArrowUpRight /></a>
    </div>
  </header>
}
