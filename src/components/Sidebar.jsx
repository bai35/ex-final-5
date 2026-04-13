import { useState } from 'react';
import '../styles/Sidebar.css';

const categories = [
  { icon: '🔧', label: 'Herramientas', count: 148 },
  { icon: '⚡', label: 'Material eléctrico', count: 94 },
  { icon: '💡', label: 'Iluminación', count: 61 },
  { icon: '🔩', label: 'Ferretería', count: 203 },
  { icon: '🪵', label: 'Madera y tableros', count: 55 },
  { icon: '🏗️', label: 'Construcción', count: 132 },
  { icon: '🌿', label: 'Jardinería', count: 47 },
];

function Sidebar() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [minPrice, setMinPrice] = useState(10);
  const [maxPrice, setMaxPrice] = useState(500);

  return (
    <aside className="sidebar">
      {/* Categorías */}
      <div className="sidebar-card">
        <div className="sidebar-card-header">
          <span className="sidebar-card-title">Categorías</span>
          {activeCategory && (
            <button className="sidebar-card-reset" onClick={() => setActiveCategory(null)}>Limpiar</button>
          )}
        </div>
        <ul className="sidebar-cat-list">
          {categories.map((cat) => (
            <li
              key={cat.label}
              className={`sidebar-cat-item ${activeCategory === cat.label ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === cat.label ? null : cat.label)}
            >
              <span className="sidebar-cat-left">
                <span className="sidebar-cat-icon">{cat.icon}</span>
                {cat.label}
              </span>
              <span className="sidebar-cat-count">{cat.count}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Precio */}
      <div className="sidebar-card">
        <div className="sidebar-card-header">
          <span className="sidebar-card-title">Precio (S/)</span>
          <button className="sidebar-card-reset" onClick={() => { setMinPrice(10); setMaxPrice(500); }}>
            Limpiar
          </button>
        </div>
        <div className="sidebar-price-body">
          <div className="price-inputs">
            <div className="price-input-wrap">
              <span className="price-input-label">Mínimo</span>
              <input
                className="price-input"
                type="number"
                value={minPrice}
                min="0"
                onChange={(e) => setMinPrice(Number(e.target.value))}
              />
            </div>
            <div className="price-input-wrap">
              <span className="price-input-label">Máximo</span>
              <input
                className="price-input"
                type="number"
                value={maxPrice}
                min="0"
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="price-slider-wrap">
            <input
              type="range"
              min="10"
              max="1000"
              value={maxPrice}
              className="price-slider"
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
          <button className="price-apply">Aplicar filtro</button>
        </div>
      </div>

      {/* Rating */}
      <div className="sidebar-card">
        <div className="sidebar-card-header">
          <span className="sidebar-card-title">Valoración</span>
        </div>
        <ul className="sidebar-rating-list">
          {[5,4,3,2].map((r) => (
            <li key={r} className="sidebar-rating-item">
              <span className="sidebar-rating-stars">{'★'.repeat(r)}{'☆'.repeat(5-r)}</span>
              <span className="sidebar-rating-label">{r === 5 ? 'Solo 5 estrellas' : `${r} estrellas o más`}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Promo banner */}
      <div className="sidebar-promo-card">
        <div className="sidebar-promo-emoji">🎁</div>
        <div className="sidebar-promo-title">¡Descuento exclusivo!</div>
        <div className="sidebar-promo-sub">Regístrate y obtén 10% OFF en tu primera compra</div>
        <button className="sidebar-promo-btn">Quiero mi descuento</button>
      </div>
    </aside>
  );
}

export default Sidebar;
