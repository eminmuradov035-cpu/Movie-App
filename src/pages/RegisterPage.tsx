import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthSideLayout, OutlinedField } from '../components/AuthSideLayout'
import { Layout } from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import { usePreferences } from '../hooks/usePreferences'

export function RegisterPage() {
  const { t } = usePreferences()
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [formValues, setFormValues] = useState({ name: '', email: '', password: '' })

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = formValues.email.trim()
    const name = formValues.name.trim() || email.split('@')[0] || 'Film Explorer'

    if (!email) {
      return
    }

    login({ name, email })
    toast.success(t('registerSuccess'))
    navigate('/profile')
  }

  return (
    <Layout showSearch={false}>
      <AuthSideLayout
        mode="register"
        title={t('registerTitle')}
        subtitle={t('registerCopy')}
        submitLabel={t('register')}
        onSubmit={handleSubmit}
        footer={
          <p>
            {t('haveAccount')}{' '}
            <Link className="sign-in-link" to="/login">
              {t('login')}
            </Link>
          </p>
        }
      >
        <OutlinedField
          id="register-name"
          label={t('name')}
          value={formValues.name}
          onChange={(name) => setFormValues((current) => ({ ...current, name }))}
          autoComplete="name"
        />
        <OutlinedField
          id="register-email"
          label={t('email')}
          type="email"
          value={formValues.email}
          onChange={(email) => setFormValues((current) => ({ ...current, email }))}
          required
          autoComplete="email"
        />
        <OutlinedField
          id="register-password"
          label={t('password')}
          type="password"
          value={formValues.password}
          onChange={(password) => setFormValues((current) => ({ ...current, password }))}
          required
          autoComplete="new-password"
          minLength={4}
        />
      </AuthSideLayout>
    </Layout>
  )
}
