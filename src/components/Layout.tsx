import { Film, LogOut, Menu, Search, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useFavorites } from '../hooks/useFavorites'
import { Footer } from './Footer'

type LayoutProps = {
  children: ReactNode
  searchValue?: string
  onSearchChange?: (value: string) => void
  showSearch?: boolean
}

export function Layout({ children, searchValue, onSearchChange, showSearch = true }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { favorites, clearFavorites } = useFavorites()

  const handleLogout = () => {
    const confirmed = window.confirm('Logout and clear your saved favorites?')

    if (confirmed) {
      clearFavorites()
      toast.info('Logged out. Favorites were cleared.')
      navigate('/')
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav-bar" aria-label="Primary navigation">
          <Link to="/" className="brand" aria-label="Movies App home">
            <Film size={30} aria-hidden="true" />
            <span>Movies App</span>
          </Link>

          <button
            className="icon-button menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>

          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/favorites" className="favorites-link" onClick={() => setMenuOpen(false)}>
              Favorites <span aria-label={`${favorites.length} favorites`}>{favorites.length}</span>
            </NavLink>
            <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </NavLink>
            <button className="logout-button" type="button" onClick={handleLogout}>
              <LogOut size={17} aria-hidden="true" />
              Logout
            </button>
          </div>
        </nav>

        {showSearch && (
          <div className="search-wrap">
            <label className="search-box" htmlFor="movie-search">
              <Search size={20} aria-hidden="true" />
              <input
                id="movie-search"
                type="search"
                value={searchValue ?? ''}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder="Movie search..."
                aria-label="Search movies"
              />
              {Boolean(searchValue) && (
                <button
                  className="clear-search"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange?.('')}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>
        )}
      </header>

      <main>{children}</main>
      <Footer />
    </div>
  )
}
