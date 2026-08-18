import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Category from './pages/Category';
import Product from './pages/Product';
import About from './pages/About';
import Contact from './pages/Contact';
import Search from './pages/Search';
import NotFound from './pages/NotFound';

const TITLES = {
  '/': "Kiyan's Shop — Everything You Need, All in One Place",
  '/categories': "Shop by Category — Kiyan's Shop",
  '/about': "About Us — Kiyan's Shop",
  '/contact': "Contact Us — Kiyan's Shop",
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // let anchor links do their thing
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname, hash]);
  useEffect(() => {
    // dynamic routes (category / product / search) set their own titles
    if (TITLES[pathname]) document.title = TITLES[pathname];
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <RouteEffects />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
}
