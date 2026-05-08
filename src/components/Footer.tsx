import { Film, Heart, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="footer-brand">
          <Film size={24} aria-hidden="true" />
          Movies App
        </Link>
        <p>Fast OMDB browsing, cached searches, personal favorites, and notes for every film.</p>
      </div>
      <div className="footer-links" aria-label="Footer navigation">
        <Link to="/">
          <Search size={17} aria-hidden="true" />
          Discover
        </Link>
        <Link to="/favorites">
          <Heart size={17} aria-hidden="true" />
          Favorites
        </Link>
      </div>
    </footer>
  )
}
