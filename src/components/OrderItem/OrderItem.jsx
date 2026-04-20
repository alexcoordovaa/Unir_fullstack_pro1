import './OrderItem.css'

const STATUS_CLASS = {
  Entregado: 'status--delivered',
  'En camino': 'status--shipping',
  Procesando: 'status--processing',
  Pendiente: 'status--pending',
}

export default function OrderItem({ order }) {
  const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <div className="order-item">
      <div className="order-item__header">
        <span className="order-item__id">{order.id}</span>
        <span className={`order-item__status ${STATUS_CLASS[order.status] || ''}`}>
          {order.status}
        </span>
      </div>
      <div className="order-item__body">
        <div className="order-item__detail">
          <span className="order-item__label">Fecha</span>
          <span className="order-item__value">{order.date}</span>
        </div>
        <div className="order-item__detail">
          <span className="order-item__label">Libros</span>
          <span className="order-item__value">{totalItems}</span>
        </div>
        <div className="order-item__detail">
          <span className="order-item__label">Total</span>
          <span className="order-item__value order-item__total">{order.total.toFixed(2)} €</span>
        </div>
      </div>
      <ul className="order-item__books">
        {order.items.map((item) => (
          <li key={item.bookId} className="order-item__book">
            <span className="order-item__book-title">{item.title}</span>
            <span className="order-item__book-qty">×{item.quantity}</span>
            <span className="order-item__book-price">{item.price.toFixed(2)} €</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
