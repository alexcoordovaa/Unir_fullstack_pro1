import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <span className="footer__logo">📚 Relatos de Papel</span>
          <p className="footer__tagline">Tu librería de confianza desde 2023</p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Tienda</h4>
            <a href="#" className="footer__link">Novedades</a>
            <a href="#" className="footer__link">Más vendidos</a>
            <a href="#" className="footer__link">Ofertas</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Ayuda</h4>
            <a href="#" className="footer__link">Envíos y devoluciones</a>
            <a href="#" className="footer__link">Preguntas frecuentes</a>
            <a href="#" className="footer__link">Contacto</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Legal</h4>
            <a href="#" className="footer__link">Aviso legal</a>
            <a href="#" className="footer__link">Privacidad</a>
            <a href="#" className="footer__link">Cookies</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Relatos de Papel. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
