import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      const ok = login(email, password)
      if (ok) {
        navigate('/profile')
      } else {
        setError('Credenciales incorrectas. Verificá tu email y contraseña.')
      }
      setLoading(false)
    }, 400)
  }

  return (
    <div className="login-page">
      <div className="login__card">
        <div className="login__header">
          <Link to="/" className="login__logo">📚 Relatos de Papel</Link>
          <h1 className="login__title">Iniciar sesión</h1>
          <p className="login__subtitle">Accedé a tu cuenta para gestionar tus pedidos</p>
        </div>

        <form className="login__form" onSubmit={handleSubmit} noValidate>
          <div className="login__field">
            <label htmlFor="email" className="login__label">Email</label>
            <input
              id="email"
              type="email"
              className="login__input"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="login__field">
            <label htmlFor="password" className="login__label">Contraseña</label>
            <input
              id="password"
              type="password"
              className="login__input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="login__error" role="alert">
              ⚠ {error}
            </div>
          )}

          <button
            type="submit"
            className="login__submit"
            disabled={loading || !email || !password}
          >
            {loading ? 'Verificando...' : 'Entrar'}
          </button>
        </form>

        <div className="login__hint">
          <p className="login__hint-title">Credenciales de prueba:</p>
          <div className="login__hint-row">
            <span>Email:</span>
            <code>usuario@relatos.com</code>
          </div>
          <div className="login__hint-row">
            <span>Contraseña:</span>
            <code>1234</code>
          </div>
        </div>

        <p className="login__back">
          <Link to="/" className="login__back-link">← Volver al inicio</Link>
        </p>
      </div>
    </div>
  )
}
