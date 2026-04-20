import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import Navbar from '../../components/Navbar/Navbar'
import { useState } from 'react'
import './Checkout.css'

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [cartOpen, setCartOpen] = useState(false)

  const handleConfirm = () => {
    window.alert('¡Pedido realizado con éxito! Gracias por tu compra en Relatos de Papel.')
    clearCart()
    navigate('/home')
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <Navbar onCartToggle={() => setCartOpen((v) => !v)} />
        <main className="checkout__empty-state">
          <span className="checkout__empty-icon">🛒</span>
          <h2>Tu carrito está vacío</h2>
          <p>Añadí libros antes de proceder al checkout.</p>
          <button className="checkout__go-btn" onClick={() => navigate('/home')}>
            Ir al catálogo
          </button>
        </main>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <Navbar onCartToggle={() => setCartOpen((v) => !v)} />

      <main className="checkout">
        <div className="checkout__container">
          <h1 className="checkout__title">Resumen del pedido</h1>

          <div className="checkout__layout">
            <div className="checkout__items-section">
              <h2 className="checkout__section-title">Artículos ({cartItems.length})</h2>
              <table className="checkout__table">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Precio unit.</th>
                    <th>Cant.</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td className="checkout__book-title">{item.title}</td>
                      <td>{item.price.toFixed(2)} €</td>
                      <td>{item.quantity}</td>
                      <td className="checkout__subtotal">
                        {(item.price * item.quantity).toFixed(2)} €
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="checkout__summary">
              <h2 className="checkout__section-title">Total a pagar</h2>

              <div className="checkout__summary-rows">
                <div className="checkout__summary-row">
                  <span>Subtotal</span>
                  <span>{cartTotal.toFixed(2)} €</span>
                </div>
                <div className="checkout__summary-row">
                  <span>Envío</span>
                  <span className="checkout__free">
                    {cartTotal >= 25 ? 'GRATIS' : '3.99 €'}
                  </span>
                </div>
                {cartTotal < 25 && (
                  <div className="checkout__shipping-note">
                    Añadí {(25 - cartTotal).toFixed(2)} € más para envío gratis
                  </div>
                )}
                <div className="checkout__summary-row checkout__summary-row--total">
                  <span>Total</span>
                  <span>{(cartTotal + (cartTotal < 25 ? 3.99 : 0)).toFixed(2)} €</span>
                </div>
              </div>

              <button className="checkout__confirm-btn" onClick={handleConfirm}>
                Confirmar pedido ✓
              </button>

              <button
                className="checkout__cancel-btn"
                onClick={() => navigate('/home')}
              >
                Seguir comprando
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
