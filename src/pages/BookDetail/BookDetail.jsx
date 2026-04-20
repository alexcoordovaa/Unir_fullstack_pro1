import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { books } from '../../mocks/books'
import { useCart } from '../../context/CartContext'
import Navbar from '../../components/Navbar/Navbar'
import Cart from '../../components/Cart/Cart'
import './BookDetail.css'

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [added, setAdded] = useState(false)
  const [book, setBook] = useState(null)

  useEffect(() => {
    const found = books.find((b) => b.id === id)
    setBook(found || null)
  }, [id])

  const handleAddToCart = () => {
    addToCart(book)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!book) {
    return (
      <div className="book-detail__not-found">
        <h2>Libro no encontrado</h2>
        <button onClick={() => navigate('/home')}>← Volver al catálogo</button>
      </div>
    )
  }

  const fullStars = Math.floor(book.rating)
  const emptyStars = 5 - fullStars

  return (
    <div className="book-detail-page">
      <Navbar onCartToggle={() => setCartOpen((v) => !v)} />

      <main className="book-detail">
        <div className="book-detail__container">
          <button className="book-detail__back" onClick={() => navigate('/home')}>
            ← Volver al catálogo
          </button>

          <div className="book-detail__layout">
            <div className="book-detail__cover-section">
              <img
                src={book.cover}
                alt={`Portada de ${book.title}`}
                className="book-detail__cover"
                onError={(e) => {
                  e.target.src = `https://placehold.co/300x420/2C3E50/white?text=${encodeURIComponent(book.title)}`
                }}
              />
              <span className="book-detail__genre-badge">{book.genre}</span>
            </div>

            <div className="book-detail__info">
              <h1 className="book-detail__title">{book.title}</h1>
              <p className="book-detail__author">por {book.author}</p>

              <div className="book-detail__stars">
                {'★'.repeat(fullStars)}{'☆'.repeat(emptyStars)}
                <span className="book-detail__rating">{book.rating} / 5</span>
              </div>

              <p className="book-detail__price">{book.price.toFixed(2)} €</p>

              <p className="book-detail__description">{book.description}</p>

              <div className="book-detail__meta">
                <div className="book-detail__meta-row">
                  <span className="book-detail__meta-label">ISBN</span>
                  <span className="book-detail__meta-value">{book.isbn}</span>
                </div>
                <div className="book-detail__meta-row">
                  <span className="book-detail__meta-label">Año</span>
                  <span className="book-detail__meta-value">{book.year}</span>
                </div>
                <div className="book-detail__meta-row">
                  <span className="book-detail__meta-label">Género</span>
                  <span className="book-detail__meta-value">{book.genre}</span>
                </div>
                <div className="book-detail__meta-row">
                  <span className="book-detail__meta-label">Stock</span>
                  <span className={`book-detail__meta-value ${book.stock < 5 ? 'book-detail__stock--low' : ''}`}>
                    {book.stock > 0 ? `${book.stock} disponibles` : 'Sin stock'}
                  </span>
                </div>
              </div>

              <div className="book-detail__actions">
                <button
                  className={`book-detail__add-btn ${added ? 'book-detail__add-btn--added' : ''}`}
                  onClick={handleAddToCart}
                  disabled={book.stock === 0}
                >
                  {added ? '✓ Añadido al carrito' : 'Añadir al carrito'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
