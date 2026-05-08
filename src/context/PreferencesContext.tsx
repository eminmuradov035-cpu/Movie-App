import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  PreferencesContext,
  STORAGE_KEYS,
  translations,
  type LanguageCode,
  type PreferencesContextValue,
  type ThemeMode,
} from './preferences'

function getStoredTheme(): ThemeMode {
  const stored = localStorage.getItem(STORAGE_KEYS.theme)
  return stored === 'light' || stored === 'dark' ? stored : 'dark'
}

function getStoredLanguage(): LanguageCode {
  const stored = localStorage.getItem(STORAGE_KEYS.language)
  return stored === 'az' || stored === 'en' || stored === 'ru' || stored === 'de' ? stored : 'en'
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getStoredTheme)
  const [language, setLanguageState] = useState<LanguageCode>(getStoredLanguage)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEYS.theme, theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem(STORAGE_KEYS.language, language)
  }, [language])

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      language,
      setTheme: setThemeState,
      setLanguage: setLanguageState,
      t: (key) => translations[language][key] ?? translations.en[key],
    }),
    [language, theme],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
