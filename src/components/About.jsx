import { ArrowRight, GraduationCap, Languages, MapPin } from 'lucide-react'
import { usePage } from '../locale'
import { Portrait } from './Hero'

export default function About({ preview = false }) {
  const { t, urls, bio, nav } = usePage()
  const heading = t('About me', 'Tentang saya')
  const story = <div className="story">{(preview ? bio.introduction : bio.about).map(text => <p key={text}>{text}</p>)}</div>
  if (preview) return <section className="wrap block about-preview" id="profil">
    <div>
      <h2>{heading}<span>.</span></h2>
      <a className="text-link" href={urls.about}>{t('More about me', 'Profil lengkap')} <ArrowRight /></a>
    </div>
    {story}
  </section>

  return <section className="wrap page">
    <div className="about-full">
      <div>
        <p className="eyebrow">{bio.name}</p>
        <h1>{heading}<span>.</span></h1>
        {story}
      </div>
      <Portrait />
    </div>
    <dl className="facts">
      <div><dt><GraduationCap />{t('Education', 'Pendidikan')}</dt>
        <dd>{bio.education}<br />{bio.period}</dd></div>
      <div><dt><MapPin />{t('Based in', 'Domisili')}</dt><dd>{bio.city}</dd></div>
      <div><dt><Languages />{t('Languages', 'Bahasa')}</dt><dd>{bio.languages}</dd></div>
    </dl>
    <div className="links">
      <a className="button primary" href={urls.experience}>{nav.experience} <ArrowRight /></a>
      <a className="button" href={urls.skills}>{nav.skills} <ArrowRight /></a>
    </div>
  </section>
}
