import { useState } from 'react'
import { CodeXml, Smartphone, Database, ShieldCheck, Cpu, Terminal, ArrowUpRight, ChevronDown, ArrowRight } from 'lucide-react'
import { usePage } from '../locale'

const icons = [CodeXml, Smartphone, Database, ShieldCheck, Cpu, Terminal]

export function Skills() {
  const [expanded, setExpanded] = useState(false)
  const { t, nav, urls, tech, description } = usePage()
  return <section className="wrap page" id="keahlian">
    <h1>{nav.skills}<span>.</span></h1>
    <div className="section-top">
      <p>{description}</p>
      <button className="expand" aria-controls="daftar" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? t('Show less', 'Ringkas') : t('Show all skills', 'Lihat semua keahlian')} <ChevronDown />
      </button>
    </div>
    <div className="grid" id="daftar">
      {tech.map(({ title, items, links }, index) => {
        const Icon = icons[index]
        return <article key={title} className="skill">
          <Icon />
          <h2>{title}</h2>
          <p>{items.slice(0, 3).join(' · ')}
            {expanded && items.length > 3 && <span className="extra-skills"> · {items.slice(3).join(' · ')}</span>}
          </p>
          <div className="links">
            {links.map(([label, url]) => <a key={label} href={url.startsWith('https:') ? url : urls.projects + '/' + url}>
              {label} <ArrowUpRight />
            </a>)}
          </div>
        </article>
      })}
    </div>
  </section>
}

export default function Experience() {
  const { nav, t, roles, urls } = usePage()
  return <section className="wrap page" id="pengalaman">
    <h1>{nav.experience}<span>.</span></h1>
    <ol className="timeline">
      <li>
        <span>{t('Internship', 'Magang')}</span>
        <div>
          <h2>{t('Data Intern', 'Magang di Bagian Data')}</h2>
          <p>Diskominfo Kota Batu</p>
          <p>{t('I interned with the data team at Batu City’s Office of Communication and Informatics. It was my first-hand introduction to how a local government office works with data.',
            'Saya menjalani magang di bagian data Dinas Komunikasi dan Informatika Kota Batu. Di sana, saya mengenal cara kerja tim data di lingkungan pemerintah daerah.')}</p>
        </div>
      </li>
      {roles.map(item => <li key={item.startYear}>
        <span>{item.startYear}–{item.endYear}</span>
        <div>
          <h2>{item.role}</h2>
          <p>{item.organization}</p>
          <p>{item.responsibilities}</p>
        </div>
      </li>)}
    </ol>
    <a className="button primary" href={urls.projects}>{t('View projects', 'Lihat proyek')} <ArrowRight /></a>
  </section>
}
