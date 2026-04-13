import '../styles/Banner.css';

function Banner() {
  return (
    <div className="banner-section">
      <div className="banner">
        <div className="banner-bg" />
        <div className="banner-content">
          <span className="banner-badge">🔥 Oferta de temporada</span>
          <h1 className="banner-title">
            Herramientas<br />
            <span>profesionales</span><br />
            al mejor precio
          </h1>
          <p className="banner-subtitle">
            Equipos de alta calidad para taller, construcción y hogar.
            Envío gratis en compras mayores a S/500.
          </p>
          <div className="banner-ctas">
            <button className="banner-cta-primary">Ver productos →</button>
            <button className="banner-cta-secondary">Ver catálogo</button>
          </div>
        </div>
        <div className="banner-dots">
          <button className="banner-dot active" />
          <button className="banner-dot" />
          <button className="banner-dot" />
        </div>
      </div>

      <div className="banner-stats">
        <div className="banner-stat">
          <span className="banner-stat-icon">🚚</span>
          <div className="banner-stat-text">
            <span className="banner-stat-value">Envío gratis</span>
            <span className="banner-stat-label">En pedidos +S/500</span>
          </div>
        </div>
        <div className="banner-stat">
          <span className="banner-stat-icon">🔄</span>
          <div className="banner-stat-text">
            <span className="banner-stat-value">30 días</span>
            <span className="banner-stat-label">Para devoluciones</span>
          </div>
        </div>
        <div className="banner-stat">
          <span className="banner-stat-icon">🔒</span>
          <div className="banner-stat-text">
            <span className="banner-stat-value">Pago seguro</span>
            <span className="banner-stat-label">100% protegido</span>
          </div>
        </div>
        <div className="banner-stat">
          <span className="banner-stat-icon">🎧</span>
          <div className="banner-stat-text">
            <span className="banner-stat-value">Soporte 24/7</span>
            <span className="banner-stat-label">Atención al cliente</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
