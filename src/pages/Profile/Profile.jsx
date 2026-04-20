import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { orders as allOrders } from '../../mocks/orders'
import Navbar from '../../components/Navbar/Navbar'
import OrderItem from '../../components/OrderItem/OrderItem'
import Cart from '../../components/Cart/Cart'
import './Profile.css'

export default function Profile() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [userOrders, setUserOrders] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    if (currentUser) {
      const filtered = allOrders
        .filter((o) => o.userId === currentUser.id)
        .slice(0, 5)
      setUserOrders(filtered)
    }
  }, [currentUser])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!currentUser) return null

  return (
    <div className="profile-page">
      <Navbar onCartToggle={() => setCartOpen((v) => !v)} />

      <main className="profile">
        <div className="profile__container">
          <div className="profile__layout">
            <aside className="profile__sidebar">
              <div className="profile__user-card">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="profile__avatar"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=2C3E50&color=fff`
                  }}
                />
                <h2 className="profile__name">{currentUser.name}</h2>
                <p className="profile__username">{currentUser.username}</p>
              </div>

              <div className="profile__info-card">
                <h3 className="profile__info-title">Datos de cuenta</h3>
                <div className="profile__info-row">
                  <span className="profile__info-label">Miembro desde</span>
                  <span className="profile__info-value">{currentUser.memberSince}</span>
                </div>
                <div className="profile__info-row">
                  <span className="profile__info-label">Dirección</span>
                  <span className="profile__info-value">{currentUser.address}</span>
                </div>
              </div>

              <button className="profile__logout-btn" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </aside>

            <section className="profile__orders">
              <h2 className="profile__orders-title">
                Mis últimos pedidos
                <span className="profile__orders-count">{userOrders.length}</span>
              </h2>

              {userOrders.length === 0 ? (
                <div className="profile__no-orders">
                  <span>📦</span>
                  <p>Todavía no tenés pedidos</p>
                </div>
              ) : (
                <div className="profile__orders-list">
                  {userOrders.map((order) => (
                    <OrderItem key={order.id} order={order} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
