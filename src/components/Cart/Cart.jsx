import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartItem from '../CartItem/CartItem'
import './Cart.css'

export default function Cart({ isOpen, onClose }) {
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'cart-overlay--visible' : ''}`}
        onClick={onClose}
      />
      <aside className={`cart ${isOpen ? 'cart--open' : ''}`}>
        <div className="cart__header">
          <h2 className="cart__title">
            <span>🛒</span> Mi carrito
          </h2>
          <button className="cart__close" onClick={onClose} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        <div className="cart__body">
          {cartItems.length === 0 ? (
            <div className="cart__empty">
              <span className="cart__empty-icon">📦</span>
              <p>Tu carrito está vacío</p>
              <small>Añade libros para empezar</small>
            </div>
          ) : (
            <>
              <div className="cart__items">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              <div className="cart__footer">
                <div className="cart__total-row">
                  <span className="cart__total-label">Total</span>
                  <span className="cart__total-amount">{cartTotal.toFixed(2)} €</span>
                </div>
                <button className="cart__checkout-btn" onClick={handleCheckout}>
                  Ir al checkout →
                </button>
                <button className="cart__clear-btn" onClick={clearCart}>
                  Vaciar carrito
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  )
}
