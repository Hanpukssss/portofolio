import { projects, profile, experience, skills } from './data.js'
import { projectCopy, skillCopy, experienceCopy } from './english.js'

const routes = {
  en: { home: '/', about: '/about', projects: '/projects', skills: '/skills', experience: '/experience', contact: '/contact' },
  id: { home: '/id', about: '/tentang', projects: '/proyek', skills: '/keahlian', experience: '/pengalaman', contact: '/kontak' },
}

const labels = {
  en: { home: 'Home', about: 'About', projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact' },
  id: { home: 'Beranda', about: 'Tentang', projects: 'Proyek', skills: 'Keahlian', experience: 'Pengalaman', contact: 'Kontak' },
}

const englishProfile = {
  ...profile,
  role: 'Web & Mobile Developer',
  summary: 'I’m an Informatics student at UMM. I build apps that make everyday tasks easier, and I’m exploring how to protect the people who use them.',
  introduction: [
    'I work on both the interfaces people use and the databases behind them. I built the village website for Desa Pesing and worked with a team on a scheduling app for the MVBT UMM volleyball club.',
    'I’m now studying cybersecurity. Outside the classroom, I’m active in UMM’s Informatics Student Association (HMIF), and I’ve interned with the data team at Diskominfo Kota Batu.',
  ],
  about: [
    'I study Informatics at Universitas Muhammadiyah Malang. I’m interested in how people use software in their daily lives. For the MVBT UMM volleyball club, my team and I built an Android app that lets players check practice times. For Desa Pesing, I built a website where village staff can publish news that residents can read on their phones.',
    'I’m now exploring cybersecurity. One of my projects is a browser extension that warns users when a web address looks suspicious.',
    'Outside the classroom, I’m active in UMM’s Informatics Student Association. Leading a team at HMIF and interning with the data team at Diskominfo Kota Batu gave me a chance to work in both a student organization and a local government office.',
  ],
  education: 'Bachelor’s degree in Informatics Engineering · Universitas Muhammadiyah Malang (UMM)',
  period: 'September 2023 – present · In progress',
  city: 'Kediri, East Java, Indonesia',
  languages: 'Indonesian (native) · English (intermediate)',
  contact: 'Have a project or a role in mind? Send me a brief description of what you’re working on and how I can help.',
  cvInfo: 'PDF · English · 2 pages',
}

const descriptions = {
  home: ['Explore my work in web and mobile development, cybersecurity and IoT, and download my CV.', 'Jelajahi proyek web, mobile, keamanan siber, dan IoT saya serta unduh CV saya.'],
  about: [englishProfile.summary, profile.summary],
  experience: ['My data internship at Diskominfo Kota Batu and my roles at HMIF UMM.', 'Pengalaman magang saya di bagian data Diskominfo Kota Batu dan peran saya di HMIF UMM.'],
  skills: ['The tools and technologies I use, with examples from my projects.', 'Teknologi dan alat yang saya gunakan beserta contoh penerapannya dalam proyek.'],
  projects: ['Explore my web, mobile, IoT and cybersecurity projects and visit four live websites.', 'Lihat proyek web, mobile, IoT, dan keamanan siber saya serta kunjungi empat situs secara langsung.'],
  contact: [englishProfile.contact, profile.contact],
}

export const pages = new Map()
for (const language of ['en', 'id']) {
  const en = language === 'en'
  const t = (english, indonesian) => en ? english : indonesian
  const urls = routes[language]
  const other = routes[t('id', 'en')]
  const bio = t(englishProfile, profile)
  const nav = labels[language]
  const catalog = projects.map(p => ({
    ...p, ...(en ? projectCopy[p.slug] : {}), url: urls.projects + '/' + p.slug,
  }))
  const tech = en ? skills.map(group => {
    const [title, items, names] = skillCopy[group.title]
    return { title, items: items || group.items, links: group.links.map(([, path], i) => [names[i], path]) }
  }) : skills
  const roles = en ? experience.map(role => ({
    ...role, ...experienceCopy[role.startYear], organization: 'Informatics Student Association, UMM',
  })) : experience
  const shared = { language, t, urls, bio, nav, catalog, tech, roles }
  for (const [key, path] of Object.entries(urls)) {
    pages.set(path, {
      ...shared, key, path, alternate: other[key],
      title: key === 'home' ? bio.name + ' | ' + bio.role : nav[key] + ' | ' + bio.name,
      description: t(...descriptions[key]),
    })
  }
  for (const project of catalog) {
    pages.set(project.url, {
      ...shared, key: 'detail', path: project.url, project,
      alternate: other.projects + '/' + project.slug,
      title: project.title + ' | ' + bio.name, description: project.summary,
    })
  }
}

export const notFound = {
  ...pages.get('/'), key: 'error', alternate: '/id',
  title: 'Page not found | ' + profile.name, description: 'Return to the project gallery.',
}
