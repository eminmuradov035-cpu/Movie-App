import { Film, LogIn, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import type { LanguageCode } from '../context/preferences'
import { useAuth } from '../hooks/useAuth'
import { useFavorites } from '../hooks/useFavorites'
import { usePreferences } from '../hooks/usePreferences'
import { Footer } from './Footer'

type LayoutProps = {
  children: ReactNode
  searchValue?: string
  onSearchChange?: (value: string) => void
  showSearch?: boolean
}

function NavPanel({
  menuOpen,
  closeMenu,
  favoritesCount,
  isAuthenticated,
  language,
  setLanguage,
  theme,
  setTheme,
  t,
  onLogout,
}: {
  menuOpen: boolean
  closeMenu: () => void
  favoritesCount: number
  isAuthenticated: boolean
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
  theme: 'dark' | 'light'
  setTheme: (theme: 'dark' | 'light') => void
  t: (key: import('../context/preferences').TranslationKey) => string
  onLogout: () => void
}) {
  return (
    <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
      <NavLink to="/" onClick={closeMenu}>
        {t('home')}
      </NavLink>
      <NavLink to="/favorites" className="favorites-link" onClick={closeMenu}>
        {t('favorites')} <span aria-label={`${favoritesCount} ${t('favorites')}`}>{favoritesCount}</span>
      </NavLink>
      <NavLink to="/profile" onClick={closeMenu}>
        {t('profile')}
      </NavLink>
      <div className="preference-controls">
        <button
          className="theme-toggle"
          type="button"
          aria-label={t('theme')}
          title={t('theme')}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
          <span>{theme === 'dark' ? t('dark') : t('light')}</span>
        </button>
        <label className="language-select">
          <span>{t('language')}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)}>
            <option value="az">AZ</option>
            <option value="en">EN</option>
            <option value="ru">RUS</option>
            <option value="de">DE</option>
          </select>
        </label>
      </div>
      {isAuthenticated ? (
        <button className="logout-button" type="button" onClick={onLogout}>
          <LogOut size={17} aria-hidden="true" />
          {t('logout')}
        </button>
      ) : (
        <Link className="nav-auth-button" to="/login" onClick={closeMenu}>
          <LogIn size={17} aria-hidden="true" />
          {t('login')}
        </Link>
      )}
    </div>
  )
}

export function Layout({ children, searchValue, onSearchChange, showSearch = true }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { favorites, clearFavorites } = useFavorites()
  const { isAuthenticated, logout } = useAuth()
  const { language, setLanguage, setTheme, t, theme } = usePreferences()
  const hasSearchValue = Boolean(searchValue?.trim())

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    const confirmed = window.confirm(t('logoutConfirm'))

    if (confirmed) {
      logout()
      clearFavorites()
      toast.info(t('logoutDone'))
      closeMenu()
      navigate('/')
    }
  }

  const navProps = {
    menuOpen,
    closeMenu,
    favoritesCount: favorites.length,
    isAuthenticated,
    language,
    setLanguage,
    theme,
    setTheme,
    t,
    onLogout: handleLogout,
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav-bar" aria-label="Primary navigation">
          <Link to="/" className="brand" aria-label={`${t('appName')} home`}>
            <Film size={30} aria-hidden="true" />
            <span>{t('appName')}</span>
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

          {menuOpen && (
            <button
              type="button"
              className="nav-backdrop"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            />
          )}

          <NavPanel {...navProps} />
        </nav>

        {showSearch && (
          <div className="search-wrap">
            <label className="search-box" htmlFor="movie-search">
              {!hasSearchValue && <Search size={20} aria-hidden="true" className="search-icon" />}
              <input
                id="movie-search"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                value={searchValue ?? ''}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder={t('searchPlaceholder')}
                aria-label="Search movies"
              />
              {hasSearchValue && (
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
