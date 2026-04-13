import '../styles/Header.css';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

const navItems = [
  { label: 'Inicio', icon: '🏠' },
  { label: 'Herramientas', icon: '🔧' },
  { label: 'Construcción', icon: '🏗️' },
  { label: 'Eléctrico', icon: '⚡' },
  { label: 'Madera', icon: '🪵' },
  { label: 'Ferretería', icon: '🔩' },
  { label: 'Jardinería', icon: '🌿' },
];

function Header() {
  const [searchText, setSearchText] = useState('');
  const [activeNav, setActiveNav] = useState('Inicio');
  const { user, logout, cartCount, setPage } = useApp();

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Buscando:', searchText);
  };

  return (
    <header className="header">
      {/* Top bar */}
      <div className="header-topbar">
        <div className="topbar-left">
          <span>📍 Lima, Perú</span>
          <span className="topbar-divider">|</span>
          <a href="#contact">Contáctanos</a>
          <span className="topbar-divider">|</span>
          <a href="#tracking">Rastrea tu pedido</a>
        </div>
        <div className="topbar-right">
          <a href="#help">Ayuda</a>
          <span className="topbar-divider">|</span>
          <a href="#blog">Blog</a>
          <span className="topbar-divider">|</span>
          <a href="#stores">Tiendas físicas</a>
        </div>
      </div>

      {/* Main header */}
      <div className="header-main">
        <div className="brand" onClick={() => setPage('home')}>
          <img src="insp/image_19.png" alt="La Casa del Carpintec" className="brand-logo" />
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="¿Qué estás buscando? Ej: taladro, cemento, cables..."
            className="search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button type="submit" className="search-btn">🔍 Buscar</button>
        </form>

        <div className="header-actions">
          {user ? (
            <button className="header-action-btn" onClick={logout}>
              <span className="header-action-icon">👤</span>
              <span className="user-greeting-header">Hola, {user.username}</span>
            </button>
          ) : (
            <button className="header-action-btn" onClick={() => setPage('login')}>
              <span className="header-action-icon">👤</span>
              <span className="header-action-label">Ingresar</span>
            </button>
          )}

          <div className="cart-btn-wrap">
            <button className="header-action-btn" onClick={() => setPage('cart')}>
              <span className="header-action-icon">🛒</span>
              <span className="header-action-label">Carrito</span>
            </button>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </div>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="header-nav">
        <div className="header-nav-inner">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
              onClick={() => setActiveNav(item.label)}
            >
              <span className="nav-item-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
          <span className="nav-spacer" />
          <button className="nav-item nav-promo">🔥 Ofertas del día</button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
