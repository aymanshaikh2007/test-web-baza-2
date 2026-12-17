import React, { useCallback, useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext';
import { useScrollPosition, useSmoothScroll } from './hooks/useScroll';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { AppRoute } from './components/MegaMenu';
import { CartDrawer } from './components/CartDrawer';
import { SearchDrawer } from './components/SearchDrawer';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { CollectionsPage, ShirtsPage, TrousersPage } from './pages/CollectionViews';
import { ProductDetails } from './pages/ProductDetails';
import { AboutPage, AccountPage, ContactPage, PolicyPage } from './pages/BrandPages';

function parseHashRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { page: 'home' };
  const [segment, param] = hash.split('/');
  if (segment === 'collections') {
    const filter =
      param === 'shirt' || param === 'trouser' || param === 'pair' ? param : 'all';
    return { page: 'collections', filter };
  }
  if (segment === 'shirts') return { page: 'shirts' };
  if (segment === 'trousers') return { page: 'trousers' };
  if (segment === 'product' && param) return { page: 'product', slug: param };
  if (segment === 'about') return { page: 'about' };
  if (segment === 'contact') return { page: 'contact' };
  if (segment === 'account') return { page: 'account' };
  if (
    segment === 'policy' &&
    (param === 'shipping' || param === 'returns' || param === 'privacy' || param === 'terms')
  ) {
    return { page: 'policy', topic: param };
  }
  return { page: 'home' };
}

function serializeHashRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'collections':
      return route.filter && route.filter !== 'all'
        ? `#/collections/${route.filter}`
        : '#/collections';
    case 'shirts':
      return '#/shirts';
    case 'trousers':
      return '#/trousers';
    case 'product':
      return `#/product/${route.slug}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'account':
      return '#/account';
    case 'policy':
      return `#/policy/${route.topic}`;
  }
}

function AppShell() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const scrolled = useScrollPosition(48);

  useSmoothScroll(true);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = serializeHashRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#EAE6DD] text-[#173D32]">
      <Loader />
      <Navbar currentRoute={route} scrolled={scrolled} onNavigate={navigate} />

      <div className="flex-1">
        {route.page === 'home' && <Home onNavigate={navigate} />}
        {route.page === 'collections' && (
          <CollectionsPage
            key={route.filter ?? 'all'}
            initialFilter={route.filter}
            onNavigate={navigate}
          />
        )}
        {route.page === 'shirts' && <ShirtsPage onNavigate={navigate} />}
        {route.page === 'trousers' && <TrousersPage onNavigate={navigate} />}
        {route.page === 'product' && (
          <ProductDetails slug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'contact' && <ContactPage />}
        {route.page === 'account' && <AccountPage onNavigate={navigate} />}
        {route.page === 'policy' && (
          <PolicyPage topic={route.topic} onNavigate={navigate} />
        )}
      </div>

      <Footer onNavigate={navigate} />
      <CartDrawer onNavigate={navigate} />
      <SearchDrawer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
