import { useState } from 'react'
import { Download } from 'lucide-react'
import { usePage } from '../locale'

export default function Cv() {
  const { bio: profile, t } = usePage()
  const [status, setStatus] = useState('ready')

  async function download(event) {
    event.preventDefault()
    if (status === 'busy') return
    setStatus('busy')
    try {
      const response = await fetch(profile.cvUrl, { signal: AbortSignal.timeout(15000) })
      const blob = await response.blob()
      if (!response.ok || blob.type !== 'application/pdf' || await blob.slice(0, 5).text() !== '%PDF-') {
        throw new Error('PDF tidak tersedia')
      }
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'CV_Reyhan_Yoga_Pratama.pdf'
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(link.href), 60000)
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  return <div className="cv">
    <a className="button" href={profile.cvUrl} download="CV_Reyhan_Yoga_Pratama.pdf"
      aria-label={t('Download Reyhan Yoga Pratama’s CV in English (PDF)', 'Unduh CV Reyhan Yoga Pratama dalam bahasa Inggris (PDF)')}
      aria-busy={status === 'busy'} onClick={download}>
      <Download /> {status === 'busy' ? t('Downloading…', 'Mengunduh…') : t('Download CV', 'Unduh CV')}
    </a>
    <small>{profile.cvInfo}</small>
    {status === 'error' && <div className="fallback" role="alert">
      {t('Download failed.', 'Unduhan gagal.')}
      <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer">{t('Open PDF', 'Buka PDF')}</a>
      <a href={'mailto:' + profile.email + '?subject=' + t('CV%20request', 'Permintaan%20CV')}>{t('Request CV by email', 'Minta CV lewat email')}</a>
    </div>}
  </div>
}
