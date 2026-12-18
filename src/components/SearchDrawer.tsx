import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { formatProductPrice, searchCatalogue } from '../utils/catalogue';
import { AppRoute } from './MegaMenu';

interface SearchDrawerProps {
  onNavigate: (route: AppRoute) => void;
}

export function SearchDrawer({ onNavigate }: SearchDrawerProps) {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => searchCatalogue(ALL_PRODUCTS, query), [query]);

  const handleSelect = (slug: string) => {
    closeSearch();
    onNavigate({ page: 'product', slug });
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-modal="true" aria-label="Search Baza Vero">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#0A1B16]/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full rounded-b-[18px] overflow-x-hidden overflow-y-auto bg-[#EAE6DD] text-[#173D32] border-b border-[#D7D4CB] max-h-[85vh]"
          >
            <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#C5C1BA]">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-5 h-5 text-[#567065] shrink-0" aria-hidden="true" />
                  <label htmlFor="bv-search-input" className="sr-only">
                    Search shirts and trousers
                  </label>
                  <input
                    ref={inputRef}
                    id="bv-search-input"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search colourways or garments (e.g. Pine, Camel, Aubergine, Trouser)"
                    className="w-full bg-transparent text-base sm:text-lg text-[#173D32] placeholder:text-[#809288] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close Search"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#173D32] hover:text-[#A5634B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Query Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] tracking-[0.18em] uppercase text-[#567065] mr-2">
                  Quick Filter:
                </span>
                {['Pine', 'Camel', 'Aubergine', 'Dusk', 'Taupe', 'Rosewood', 'Trouser'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 rounded-[18px] text-xs bg-[#F4F2EE] border border-[#D7D4CB] hover:border-[#173D32] transition-colors"
                  >
                    {term}
                  </button>
                ))}
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="px-2 py-1 text-xs text-[#A5634B] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="mt-8">
                {results.length === 0 ? (
                  <p className="py-8 text-sm text-[#567065]">
                    No garments matched “{query}”. Try Pine, Camel, Aubergine, Dusk, Taupe, Rosewood, or Trouser.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {results.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.slug)}
                        className="flex items-center gap-4 p-4 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] hover:border-[#173D32] text-left transition-colors"
                      >
                        <span
                          className="w-10 h-12 shrink-0 border border-[#173D32]/20"
                          style={{ backgroundColor: item.colourHex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-xl tracking-[0.08em] text-[#173D32]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#567065] truncate">{item.colourName}</p>
                          <p className="text-[11px] text-[#252729] mt-1 tabular-nums">
                            {formatProductPrice(item.priceInr, 'Price Pending')}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
