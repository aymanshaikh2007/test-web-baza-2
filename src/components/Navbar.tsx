import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BazaVeroLogo } from './BazaVeroLogo';
import { AppRoute, MegaMenu } from './MegaMenu';
import { AnnouncementBar } from './AnnouncementBar';
import { SHIRT_PRODUCTS } from '../data/products';

interface NavbarProps {
  currentRoute: AppRoute;
  scrolled: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ currentRoute, scrolled, onNavigate }: NavbarProps) {
  const { summary, openCart, openSearch } = useCart();
  const [activeMega, setActiveMega] = useState<'collections' | 'shirts' | 'trousers' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHeroTop = false;

  const headerBg = scrolled || activeMega
    ? 'bg-[#EAE6DD]/98 backdrop-blur-md text-[#173D32] border-b border-[#D7D4CB]'
    : 'bg-[#EAE6DD]/92 backdrop-blur-md text-[#173D32] border-b border-[#D7D4CB]/80';

  const linkClass = 'text-[#173D32] hover:text-[#A5634B]';

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setActiveMega(null);
    setMobileOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-40">
      <AnnouncementBar />

      <header
        className={`relative transition-colors duration-300 ${headerBg}`}
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 md:h-[72px] grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          {/* Left Zone: Desktop Nav Links / Mobile Menu Trigger */}
          <div className="flex items-center min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`md:hidden p-2 -ml-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center ${linkClass}`}
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-xs tracking-[0.2em] uppercase font-medium">
              <button
                type="button"
                onMouseEnter={() => setActiveMega('collections')}
                onClick={() => handleNavClick({ page: 'collections', filter: 'all' })}
                className={`whitespace-nowrap shrink-0 py-2 border-b border-transparent hover:border-current transition-colors ${linkClass}`}
              >
                Collections
              </button>
              <button
                type="button"
                onMouseEnter={() => setActiveMega('shirts')}
                onClick={() => handleNavClick({ page: 'shirts' })}
                className={`whitespace-nowrap shrink-0 py-2 border-b border-transparent hover:border-current transition-colors ${linkClass}`}
              >
                Shirts
              </button>
              <button
                type="button"
                onMouseEnter={() => setActiveMega('trousers')}
                onClick={() => handleNavClick({ page: 'trousers' })}
                className={`whitespace-nowrap shrink-0 py-2 border-b border-transparent hover:border-current transition-colors ${linkClass}`}
              >
                Trousers
              </button>
            </nav>
          </div>

          {/* Centre Zone: Official BAZA VERO Logo */}
          <div className="flex items-center justify-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'home' })}
              aria-label="BAZA VERO Home"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5634B]"
            >
              <span className="md:hidden">
                <BazaVeroLogo
                  variant={isHomeHeroTop ? 'reverse' : 'primary'}
                  size="sm"
                  showEstd={true}
                  wordmarkOnly={true}
                />
              </span>
              <span className="hidden md:inline-flex">
                <BazaVeroLogo
                  variant={isHomeHeroTop ? 'reverse' : 'primary'}
                  size="md"
                  showEstd={true}
                  wordmarkOnly={true}
                />
              </span>
            </button>
          </div>

          {/* Right Zone: Search, Account, Shopping Bag */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 text-xs tracking-[0.18em] uppercase font-medium">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open Search"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-1.5 whitespace-nowrap shrink-0 transition-colors ${linkClass}`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick({ page: 'account' })}
              aria-label="Account"
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-1.5 whitespace-nowrap shrink-0 transition-colors ${linkClass}`}
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">Account</span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping Bag (${summary.totalItems} items)`}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-1.5 whitespace-nowrap shrink-0 transition-colors ${linkClass}`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Bag ({summary.totalItems})
              </span>
            </button>
          </div>
        </div>

        <MegaMenu
          activeMenu={activeMega}
          onNavigate={handleNavClick}
          onClose={() => setActiveMega(null)}
        />
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1B16] text-[#EAE6DD] flex flex-col justify-between p-6 overflow-y-auto md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#173D32]">
              <BazaVeroLogo variant="reverse" size="sm" showEstd={true} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#EAE6DD]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="mt-8 space-y-5">
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'collections', filter: 'all' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                COLLECTIONS
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'shirts' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                SHIRTS
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'trousers' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                TROUSERS
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'collections', filter: 'pair' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1 text-[#CEB2A3]"
              >
                THE PAIR
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'about' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                ABOUT BAZA VERO
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'contact' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                CONTACT
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'account' })}
                className="block w-full text-left font-display text-3xl tracking-[0.14em] py-1"
              >
                ACCOUNT
              </button>
            </nav>

            <div className="mt-8 pt-6 border-t border-[#173D32]">
              <p className="text-xs tracking-[0.2em] uppercase text-[#809288] mb-4">
                The Six Colourways
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SHIRT_PRODUCTS.map((shirt) => (
                  <button
                    key={shirt.id}
                    type="button"
                    onClick={() => handleNavClick({ page: 'product', slug: shirt.slug })}
                    className="flex items-center gap-2.5 text-left py-2"
                  >
                    <span
                      className="w-3.5 h-3.5 shrink-0 border border-[#EAE6DD]/30"
                      style={{ backgroundColor: shirt.colourHex }}
                      aria-hidden="true"
                    />
                    <span className="font-display text-base tracking-[0.12em]">
                      {shirt.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#173D32] flex items-center justify-between text-xs text-[#809288]">
            <span>MAN MODE ON</span>
            <span>INDIA · ESTD 2026</span>
          </div>
        </div>
      )}
    </div>
  );
}
