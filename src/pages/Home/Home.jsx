import { useState, useEffect } from 'react'
import { books as allBooks } from '../../mocks/books'
import Navbar from '../../components/Navbar/Navbar'
import SearchBar from '../../components/SearchBar/SearchBar'
import BookGrid from '../../components/BookGrid/BookGrid'
import Cart from '../../components/Cart/Cart'
import Footer from '../../components/Footer/Footer'
import './Home.css'

export default function Home() {
  const [query, setQuery] = useState('')
  const [filteredBooks, setFilteredBooks] = useState(allBooks)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    if (!query.trim()) {
      setFilteredBooks(allBooks)
      return
    }
    const lower = query.toLowerCase()
    setFilteredBooks(
      allBooks.filter(
        (b) =>
          b.title.toLowerCase().includes(lower) ||
          b.author.toLowerCase().includes(lower) ||
          b.genre.toLowerCase().includes(lower)
      )
    )
  }, [query])

  return (
    <div className="home">
      <Navbar onCartToggle={() => setCartOpen((v) => !v)} />

      <main className="home__main">
        <div className="home__toolbar">
          <div className="home__toolbar-left">
            <h1 className="home__title">Catálogo</h1>
            <span className="home__count">
              {filteredBooks.length} {filteredBooks.length === 1 ? 'libro' : 'libros'}
            </span>
          </div>
          <SearchBar onChange={setQuery} />
        </div>

        <BookGrid books={filteredBooks} />
      </main>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <Footer />
    </div>
  )
}
