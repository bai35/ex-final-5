import { useApp } from '../context/AppContext';
import products from '../data/products';
import '../styles/pages/CartPage.css';

function CartPage() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, setPage } = useApp();

  const shipping = cartTotal >= 500 ? 0 : 25;
  const suggested = products.slice(0, 4);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <div className="cart-breadcrumb">
            <span onClick={() => setPage('home')} className="cart-link">Inicio</span>
            {' / '}carrito de compras
          </div>
          <h1 className="cart-title">
            <span className="cart-icon-title">🛒</span> Mi carrito
          </h1>
          <div className="cart-empty">
            <p>Tu carrito está vacío.</p>
            <button className="cart-go-home" onClick={() => setPage('home')}>
              Ver productos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-breadcrumb">
          <span onClick={() => setPage('home')} className="cart-link">Inicio</span>
          {' / '}carrito de compras
        </div>

        <h1 className="cart-title">
          <span className="cart-icon-title">🛒</span> Mi carrito
        </h1>

        <div className="cart-layout">
          {/* Lista de productos */}
          <div className="cart-items-wrap">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="cart-row">
                    <td className="cart-product-cell">
                      <img src={item.image} alt={item.name} className="cart-product-img" />
                      <div className="cart-product-info">
                        <span className="cart-product-name">{item.name}</span>
                        <span className="cart-product-original">S/{item.price.toFixed(2)}</span>
                      </div>
                    </td>
                    <td className="cart-price">S/{item.price.toFixed(2)}</td>
                    <td className="cart-qty-cell">
                      <div className="cart-qty-controls">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <input
                          className="cart-qty-input"
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, e.target.value)}
                        />
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="cart-subtotal">
                      S/{(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td>
                      <button
                        className="cart-remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Eliminar"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-actions">
              <button className="cart-clear-btn" onClick={clearCart}>
                🗑 Eliminar carrito
              </button>
              <button className="cart-continue-btn" onClick={() => setPage('home')}>
                ← Seguir comprando
              </button>
            </div>
          </div>

          {/* Resumen */}
          <div className="cart-summary">
            <h2 className="cart-summary-title">resumen</h2>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>S/ {cartTotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Envío</span>
              <span className={shipping === 0 ? 'cart-free' : ''}>
                {shipping === 0 ? 'gratis' : `S/ ${shipping.toFixed(2)}`}
              </span>
            </div>
            {shipping === 0 && (
              <div className="cart-free-badge">
                <span className="cart-free-check">✔</span> ¡Envío gratis!
              </div>
            )}
            {shipping > 0 && (
              <p className="cart-shipping-hint">
                Agrega S/ {(500 - cartTotal).toFixed(2)} más para envío gratis
              </p>
            )}
            <div className="cart-summary-total">
              <span>Total :</span>
              <span>S/{(cartTotal + shipping).toFixed(2)}</span>
            </div>
            <button className="cart-pay-btn">IR A PAGAR</button>
          </div>
        </div>

        {/* Talvez te interesa */}
        <div className="cart-suggested">
          <h2 className="cart-suggested-title">talvez te interesa</h2>
          <div className="cart-suggested-grid">
            {suggested.map((product) => (
              <div key={product.id} className="cart-suggested-card">
                <img src={product.image} alt={product.name} className="cart-suggested-img" />
                <div className="cart-suggested-info">
                  <div className="cart-suggested-stars">★★★★★</div>
                  <p className="cart-suggested-name">{product.name}</p>
                  <p className="cart-suggested-price">S/{product.price.toFixed(2)}</p>
                  <button
                    className="cart-suggested-btn"
                    onClick={() => addToCart(product)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
