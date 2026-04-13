import '../styles/Promo.css';
import promoProducts from '../data/promoProducts';

function Promo() {
  return (
    <section className="promo-section">
      <div className="promo-inner">
        <div className="section-header">
          <h2 className="section-title">Mejora tu terraza</h2>
          <button className="section-link">Ver todos →</button>
        </div>
        <div className="promo-grid">
          {promoProducts.map((p) => (
            <div key={p.id} className="promo-card">
              <div className="promo-img-wrap">
                <img src={p.image} alt={p.name} />
                {p.badge && <span className="promo-badge-overlay">{p.badge}</span>}
              </div>
              <div className="promo-body">
                <div className="promo-tag">@Carpintac</div>
                <div className="promo-name">{p.name}</div>
                <div className="promo-price">S/ {p.price.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Promo;
