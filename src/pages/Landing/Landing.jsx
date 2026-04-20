import { useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { books } from '../../mocks/books'
import BookCard from '../../components/BookCard/BookCard'
import Footer from '../../components/Footer/Footer'
import './Landing.css'

export default function Landing() {
  const navigate = useNavigate()

  const featuredBooks = useMemo(() => {
    const shuffled = [...books].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  }, [])

  return (
    <div className="landing">
      <section className="landing__hero">
        <div className="landing__hero-content">
          <h1 className="landing__hero-title">
            Relatos de Papel
          </h1>
          <p className="landing__hero-subtitle">
            Descubrí miles de historias que esperan ser leídas. Clásicos, fantasía,
            thriller y mucho más — todo en un solo lugar.
          </p>
          <button
            className="landing__hero-cta"
            onClick={() => navigate('/home')}
          >
            Explorar catálogo →
          </button>
        </div>
      </section>

      <section className="landing__features">
        <div className="landing__features-container">
          <h2 className="landing__section-title">¿Por qué elegirnos?</h2>
          <div className="landing__features-grid">
            <div className="landing__feature-card">
              <span className="landing__feature-icon">🚚</span>
              <h3>Envío gratis</h3>
              <p>En todos los pedidos superiores a 25 €. Entrega en 24-48h hábiles a toda España.</p>
            </div>
            <div className="landing__feature-card">
              <span className="landing__feature-icon">🔄</span>
              <h3>Devoluciones fáciles</h3>
              <p>30 días para devolver cualquier libro sin preguntas. Tu satisfacción es nuestra prioridad.</p>
            </div>
            <div className="landing__feature-card">
              <span className="landing__feature-icon">📖</span>
              <h3>Novedades semanales</h3>
              <p>Más de 500 títulos nuevos cada semana. Siempre encontrás lo que buscás.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="landing__featured">
        <div className="landing__featured-container">
          <h2 className="landing__section-title">Títulos destacados</h2>
          <div className="landing__featured-grid">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <div className="landing__featured-cta">
            <button className="landing__see-all" onClick={() => navigate('/home')}>
              Ver todo el catálogo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
