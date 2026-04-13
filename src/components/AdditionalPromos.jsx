import '../styles/AdditionalPromos.css';
import additionalProducts from '../data/additionalProducts';

function AdditionalPromos() {
  return (
    <section className="additional-section">
      <div className="additional-inner">
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'24px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'24px', fontWeight:800, color:'var(--gray-900)' }}>
            Ofertas especiales de la semana
          </h2>
          <button style={{ fontSize:'13px', fontWeight:600, color:'var(--green-600)', cursor:'pointer', background:'none', border:'none', fontFamily:'var(--font-body)' }}>
            Ver todas →
          </button>
        </div>
        <div className="additional-grid">
          {additionalProducts.map((p) => (
            <div key={p.id} className="additional-card">
              <div className="additional-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="additional-body">
                <span className="additional-discount-tag">{p.discount}</span>
                <div className="additional-name">{p.name}</div>
                <div className="additional-prices">
                  <span className="additional-price-old">S/ {p.originalPrice.toFixed(2)}</span>
                  <span className="additional-price-new">S/ {p.price.toFixed(2)}</span>
                </div>
                <button className="additional-btn">🛒 Comprar ahora</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdditionalPromos;
