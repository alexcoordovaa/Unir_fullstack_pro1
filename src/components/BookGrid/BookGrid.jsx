import BookCard from '../BookCard/BookCard'
import './BookGrid.css'

export default function BookGrid({ books }) {
  if (books.length === 0) {
    return (
      <div className="book-grid__empty">
        <span className="book-grid__empty-icon">🔍</span>
        <p>No se encontraron libros</p>
        <small>Intentá con otro título o autor</small>
      </div>
    )
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
