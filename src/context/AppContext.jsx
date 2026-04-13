import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // --- Auth ---
  const [user, setUser] = useState(null); // { username, email }

  const login = (username, password) => {
    // Simulación: cualquier credencial válida ingresa
    if (username.trim() && password.trim()) {
      setUser({ username, email: `${username}@mail.com` });
      return true;
    }
    return false;
  };

  const register = (username, email, password) => {
    if (username.trim() && email.trim() && password.trim()) {
      setUser({ username, email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  // --- Cart ---
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // --- Navigation ---
  const [page, setPage] = useState('home'); // 'home' | 'login' | 'register' | 'cart'

  return (
    <AppContext.Provider
      value={{
        user, login, register, logout,
        cart, addToCart, removeFromCart, updateQuantity, clearCart,
        cartCount, cartTotal,
        page, setPage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
