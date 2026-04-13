import './App.css';
import { useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Banner from './components/Banner';
import Brands from './components/Brands';
import Products from './components/Products';
import Promo from './components/Promo';
import AdditionalPromos from './components/AdditionalPromos';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';

function HomePage() {
  return (
    <div className="App">
      <Header />
      <Brands />
      <Banner />
      <div className="page-layout">
        <Sidebar />
        <main className="main-content">
          <Products />
        </main>
      </div>
      <Promo />
      <AdditionalPromos />
      <Footer />
    </div>
  );
}

function App() {
  const { page } = useApp();

  if (page === 'login' || page === 'register') return <AuthPage />;

  if (page === 'cart') {
    return (
      <div className="App">
        <Header />
        <CartPage />
        <Footer />
      </div>
    );
  }

  return <HomePage />;
}

export default App;
