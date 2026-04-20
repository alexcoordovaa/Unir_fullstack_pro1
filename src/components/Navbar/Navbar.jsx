import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import './Navbar.css'

export default function Navbar({ onCartToggle }) {
  const { currentUser, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/home" className="navbar__logo">
          <span className="navbar__logo-icon">📚</span>
          <span className="navbar__logo-text">Relatos de Papel</span>
        </Link>

        <div className="navbar__actions">
          {currentUser ? (
            <>
              <Link to="/profile" className="navbar__link">
                Mi Perfil
              </Link>
              <button className="navbar__btn-logout" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="navbar__link">
              Iniciar sesión
            </Link>
          )}

          <button className="navbar__cart-btn" onClick={onCartToggle} aria-label="Abrir carrito">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}
