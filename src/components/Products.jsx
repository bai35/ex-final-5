import '../styles/Products.css';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import products from '../data/products';

const ALL_CATS = ['Todos', 'Taladros', 'Sierras', 'Construcción', 'Eléctrico', 'Pinturas', 'Seguridad'];

function StarRating({ rating }) {
  return (
    <span className="product-stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= Math.round(rating) ? '#f59e0b' : '#d1d5db' }}>★</span>
      ))}
    </span>
  );
}

function Products() {
  const { addToCart } = useApp();
  const [activeCat, setActiveCat] = useState('Todos');
  const [sort, setSort] = useState('popular');
  const [wishlist, setWishlist] = useState([]);
  const [added, setAdded] = useState({});

  const filtered = products
    .filter((p) => activeCat === 'Todos' || p.category === activeCat)
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      return b.reviews - a.reviews; // popular
    });

  const toggleWishlist = (id) =>
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [product.id]: false })), 1200);
  };

  return (
    <section className="products-section">
      {/* Toolbar */}
      <div className="products-toolbar">
        <div className="products-toolbar-left">
          <h2 className="products-title">Productos</h2>
          <span className="products-count">{filtered.length} resultados</span>
        </div>
        <div className="products-toolbar-right">
          <select className="products-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Más vendidos</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="rating">Mejor valorado</option>
          </select>
        </div>
      </div>

      {/* Category tabs */}
      <div className="products-cats">
        {ALL_CATS.map((cat) => (
          <button
            key={cat}
            className={`products-cat-tab ${activeCat === cat ? 'active' : ''}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="products-grid">
        {filtered.map((product) => (
          <div key={product.id} className="product-card">
            {product.discount && <span className="product-badge">{product.discount}</span>}
            <button
              className={`product-wishlist ${wishlist.includes(product.id) ? 'active' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              title="Favoritos"
            >
              {wishlist.includes(product.id) ? '♥' : '♡'}
            </button>

            <div className="product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Producto'; }}
              />
            </div>

            <div className="product-body">
              <div className="product-meta-row">
                <span className="product-category">{product.category}</span>
                <span className="product-brand">{product.brand}</span>
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-rating">
                <StarRating rating={product.rating} />
                <span className="product-rating-num">{product.rating}</span>
                <span className="product-reviews">({product.reviews})</span>
              </div>
              <div className="product-price-row">
                <span className="product-price">S/ {product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="product-price-old">S/ {product.oldPrice.toFixed(2)}</span>
                )}
                {product.discount && (
                  <span className="product-discount">{product.discount}</span>
                )}
              </div>
              <button
                className={`product-add-btn ${added[product.id] ? 'added' : ''}`}
                onClick={() => handleAdd(product)}
              >
                {added[product.id] ? '✓ Agregado' : '🛒 Agregar al carrito'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="products-empty">
          <p>No hay productos en esta categoría aún.</p>
        </div>
      )}
    </section>
  );
}

export default Products;
