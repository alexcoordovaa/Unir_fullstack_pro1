import { useNavigate } from 'react-router-dom'
import './BookCard.css'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <div className="book-card__stars" aria-label={`Rating: ${rating}`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
      <span className="book-card__rating-num">{rating}</span>
    </div>
  )
}

export default function BookCard({ book }) {
  const navigate = useNavigate()

  return (
    <article
      className="book-card"
      onClick={() => navigate(`/books/${book.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/books/${book.id}`)}
    >
      <div className="book-card__cover-wrapper">
        <img
          src={book.cover}
          alt={`Portada de ${book.title}`}
          className="book-card__cover"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://placehold.co/200x280/2C3E50/white?text=${encodeURIComponent(book.title)}`
          }}
        />
        <span className="book-card__genre">{book.genre}</span>
      </div>
      <div className="book-card__info">
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <StarRating rating={book.rating} />
        <div className="book-card__footer">
          <span className="book-card__price">{book.price.toFixed(2)} €</span>
          <span className="book-card__year">{book.year}</span>
        </div>
      </div>
    </article>
  )
}
