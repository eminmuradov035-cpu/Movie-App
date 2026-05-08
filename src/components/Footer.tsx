import { Film, Heart, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePreferences } from '../hooks/usePreferences'

export function Footer() {
  const { t } = usePreferences()

  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="footer-brand">
          <Film size={24} aria-hidden="true" />
          {t('appName')}
        </Link>
        <p>{t('footerCopy')}</p>
      </div>
      <div className="footer-links" aria-label="Footer navigation">
        <Link to="/">
          <Search size={17} aria-hidden="true" />
          {t('discover')}
        </Link>
        <Link to="/favorites">
          <Heart size={17} aria-hidden="true" />
          {t('favorites')}
        </Link>
      </div>
    </footer>
  )
}
