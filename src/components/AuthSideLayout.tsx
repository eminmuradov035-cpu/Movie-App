import { Film, Heart, Languages, PlayCircle } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { TranslationKey } from '../context/preferences'
import { usePreferences } from '../hooks/usePreferences'

type AuthSideLayoutProps = {
  mode: 'login' | 'register'
  title: string
  subtitle: string
  submitLabel: string
  footer: ReactNode
  rememberMe?: boolean
  rememberChecked?: boolean
  onRememberChange?: (checked: boolean) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  children: ReactNode
}

const featureKeys: Array<{ icon: typeof Film; titleKey: TranslationKey; descKey: TranslationKey }> = [
  { icon: Film, titleKey: 'authFeatureBrowseTitle', descKey: 'authFeatureBrowseDesc' },
  { icon: Heart, titleKey: 'authFeatureFavoritesTitle', descKey: 'authFeatureFavoritesDesc' },
  { icon: PlayCircle, titleKey: 'authFeatureTrailersTitle', descKey: 'authFeatureTrailersDesc' },
  { icon: Languages, titleKey: 'authFeatureLangTitle', descKey: 'authFeatureLangDesc' },
]

export function AuthSideLayout({
  mode,
  title,
  subtitle,
  submitLabel,
  footer,
  rememberMe = false,
  rememberChecked = false,
  onRememberChange,
  onSubmit,
  children,
}: AuthSideLayoutProps) {
  const { t } = usePreferences()

  return (
    <section className="sign-in-side-page" aria-labelledby="auth-form-title">
      <div className="sign-in-side">
        <aside className="sign-in-side-promo">
          <Link to="/" className="sign-in-brand">
            <Film size={28} aria-hidden="true" />
            <span>{t('appName')}</span>
          </Link>
          <ul className="sign-in-features">
            {featureKeys.map(({ icon: Icon, titleKey, descKey }) => (
              <li key={titleKey}>
                <span className="sign-in-feature-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <div>
                  <strong>{t(titleKey)}</strong>
                  <p>{t(descKey)}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <div className="sign-in-side-panel">
          <div className="sign-in-card">
            <form className="sign-in-form" onSubmit={onSubmit} noValidate>
              <header className="sign-in-card-header">
                <h1 id="auth-form-title">{title}</h1>
                <p>{subtitle}</p>
              </header>

              <div className="sign-in-fields">{children}</div>

              {rememberMe && mode === 'login' && (
                <label className="sign-in-remember">
                  <input
                    type="checkbox"
                    checked={rememberChecked}
                    onChange={(event) => onRememberChange?.(event.target.checked)}
                  />
                  <span>{t('rememberMe')}</span>
                </label>
              )}

              <button className="sign-in-submit" type="submit">
                {submitLabel}
              </button>

              <footer className="sign-in-card-footer">{footer}</footer>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export function OutlinedField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required,
  autoComplete,
  minLength,
}: {
  id: string
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  autoComplete?: string
  minLength?: number
}) {
  return (
    <label className="sign-in-field" htmlFor={id}>
      <span className="sign-in-field-label">{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        autoComplete={autoComplete}
        minLength={minLength}
      />
    </label>
  )
}
