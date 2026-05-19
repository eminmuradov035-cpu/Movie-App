import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthSideLayout, OutlinedField } from '../components/AuthSideLayout'
import { Layout } from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import { usePreferences } from '../hooks/usePreferences'

export function LoginPage() {
  const { t } = usePreferences()
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [formValues, setFormValues] = useState({ email: '', password: '' })
  const [rememberMe, setRememberMe] = useState(true)

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = formValues.email.trim()

    if (!email) {
      return
    }

    const name = email.split('@')[0] || 'Film Explorer'
    login({ name, email })
    toast.success(t('loginSuccess'))
    navigate('/profile')
  }

  return (
    <Layout showSearch={false}>
      <AuthSideLayout
        mode="login"
        title={t('loginTitle')}
        subtitle={t('loginCopy')}
        submitLabel={t('login')}
        rememberMe
        rememberChecked={rememberMe}
        onRememberChange={setRememberMe}
        onSubmit={handleSubmit}
        footer={
          <p>
            {t('needAccount')}{' '}
            <Link className="sign-in-link" to="/register">
              {t('register')}
            </Link>
          </p>
        }
      >
        <OutlinedField
          id="login-email"
          label={t('email')}
          type="email"
          value={formValues.email}
          onChange={(email) => setFormValues((current) => ({ ...current, email }))}
          required
          autoComplete="email"
        />
        <OutlinedField
          id="login-password"
          label={t('password')}
          type="password"
          value={formValues.password}
          onChange={(password) => setFormValues((current) => ({ ...current, password }))}
          required
          autoComplete="current-password"
          minLength={4}
        />
      </AuthSideLayout>
    </Layout>
  )
}
