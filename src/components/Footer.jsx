import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-inner">
          <div className="footer-brand-col">
            <img src="insp/image_19.png" alt="La Casa del Carpintec" className="footer-logo" />
            <p className="footer-about">
              Tu tienda de confianza para herramientas, ferretería y materiales de construcción en Lima y todo el Perú.
            </p>
            <div className="footer-socials">
              <a href="#fb" className="footer-social">f</a>
              <a href="#ig" className="footer-social">📷</a>
              <a href="#yt" className="footer-social">▶</a>
              <a href="#pin" className="footer-social">P</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Categorías</h4>
            {['Herramientas eléctricas','Ferretería','Material eléctrico','Construcción','Madera y tableros','Jardinería'].map(c => (
              <a key={c} href="#" className="footer-link">{c}</a>
            ))}
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Mi cuenta</h4>
            {['Iniciar sesión','Crear cuenta','Mis pedidos','Lista de deseos','Seguimiento de envío'].map(c => (
              <a key={c} href="#" className="footer-link">{c}</a>
            ))}
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Ayuda</h4>
            {['Preguntas frecuentes','Política de devoluciones','Envíos','Garantías','Contáctanos'].map(c => (
              <a key={c} href="#" className="footer-link">{c}</a>
            ))}
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Newsletter</h4>
            <p className="footer-newsletter-sub">Recibe ofertas exclusivas en tu correo</p>
            <div className="footer-email-form">
              <input className="footer-email-input" type="email" placeholder="tu@correo.com" />
              <button className="footer-email-btn">→</button>
            </div>
            <div className="footer-payments">
              {['💳 Visa','💳 MC','💳 Yape','💳 Plin'].map(p => (
                <span key={p} className="footer-payment-chip">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>© 2025 La Casa del Carpintec. Todos los derechos reservados.</span>
          <div className="footer-bottom-links">
            <a href="#">Privacidad</a>
            <a href="#">Términos y condiciones</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
