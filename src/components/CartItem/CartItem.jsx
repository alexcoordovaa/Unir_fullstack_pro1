import { useCart } from '../../context/CartContext'
import './CartItem.css'

export default function CartItem({ item }) {
  const { removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <div className="cart-item__info">
        <p className="cart-item__title">{item.title}</p>
        <p className="cart-item__meta">
          {item.price.toFixed(2)} € × {item.quantity}
        </p>
      </div>
      <div className="cart-item__right">
        <span className="cart-item__subtotal">
          {(item.price * item.quantity).toFixed(2)} €
        </span>
        <button
          className="cart-item__remove"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Eliminar ${item.title}`}
        >
          ✕
        </button>
      </div>
    </div>
  )
}
