import React, { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus, Ruler, X } from 'lucide-react';
import {
  ALL_PRODUCTS,
  Product,
  SHIRT_PRODUCTS,
  SIZE_GUIDE_PLACEHOLDER,
  TROUSER_PRODUCTS,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { formatProductPrice } from '../utils/catalogue';
import { ProductGallery } from '../components/ProductGallery';
import { ProductCard } from '../components/ProductCard';
import { AppRoute } from '../components/MegaMenu';

interface ProductDetailsProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function ProductDetails({ slug, onNavigate }: ProductDetailsProps) {
  const product: Product =
    ALL_PRODUCTS.find((p) => p.slug === slug) ?? SHIRT_PRODUCTS[0];
  const [selectedTrouserId, setSelectedTrouserId] = useState(TROUSER_PRODUCTS[0].id);
  const trouser =
    TROUSER_PRODUCTS.find((t) => t.id === selectedTrouserId) ?? TROUSER_PRODUCTS[0];

  const { addItem, addPair } = useCart();

  const [selectedSize, setSelectedSize] = useState(product.sizes[1]?.label ?? product.sizes[0].label);
  const [trouserPairSize, setTrouserPairSize] = useState('32');
  const [quantity, setQuantity] = useState(1);
  const [showPairPicker, setShowPairPicker] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes[1]?.label ?? product.sizes[0].label);
    setQuantity(1);
    setShowPairPicker(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [product]);

  const relatedProducts =
    product.category === 'trouser'
      ? [
          ...TROUSER_PRODUCTS.filter((t) => t.id !== product.id),
          ...SHIRT_PRODUCTS.slice(0, 2),
        ].slice(0, 3)
      : SHIRT_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const sizeGuide =
    product.category === 'trouser' ? SIZE_GUIDE_PLACEHOLDER.trouser : SIZE_GUIDE_PLACEHOLDER.shirt;

  return (
    <main className="pt-28 pb-24 bg-[#EAE6DD] text-[#173D32]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#D7D4CB] pb-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#567065] hover:text-[#173D32]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Collection</span>
          </button>
          <span className="text-xs tracking-[0.18em] uppercase text-[#567065]">
            {product.category === 'shirt' ? 'Shirts' : 'Trousers'} · {product.name}
          </span>
        </div>

        {/* Main 2-Column Purchase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <ProductGallery product={product} />
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#A5634B]">
                {product.subtitle}
              </p>
              <h1 className="mt-2 font-display text-5xl sm:text-6xl tracking-[0.06em] leading-none">
                {product.name}
              </h1>
              <p className="mt-4 text-base font-medium text-[#252729] tabular-nums">
                {formatProductPrice(product.priceInr, product.pricePlaceholderLabel)}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#252729] leading-relaxed">
              {product.shortDescription}
            </p>
            <p className="text-sm text-[#567065] leading-relaxed">
              {product.editorialNote}
            </p>

            {/* Colourway Selection */}
            <div className="pt-5 border-t border-[#D7D4CB]">
              <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase mb-3">
                <span className="text-[#567065]">Colour</span>
                <span className="text-[#173D32] font-medium">{product.colourName}</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {(product.category === 'shirt' ? SHIRT_PRODUCTS : TROUSER_PRODUCTS).map((item) => {
                  const active = item.id === product.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate({ page: 'product', slug: item.slug })}
                      aria-label={`Switch to ${item.name}`}
                      title={item.name}
                      className={`flex items-center gap-2 px-3 py-2 rounded-[18px] border text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#173D32] bg-[#F4F2EE] font-medium'
                          : 'border-[#D7D4CB] hover:border-[#173D32]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 border border-[#173D32]/25"
                        style={{ backgroundColor: item.colourHex }}
                        aria-hidden="true"
                      />
                      <span>
                        {item.category === 'shirt'
                          ? item.name.replace('THE ', '')
                          : item.colourName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection & Size Guide */}
            <div className="pt-5 border-t border-[#D7D4CB]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs tracking-[0.18em] uppercase text-[#567065]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#173D32] hover:text-[#A5634B] transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size.label;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      disabled={!size.available}
                      onClick={() => setSelectedSize(size.label)}
                      className={`h-11 rounded-[18px] text-xs tracking-[0.16em] uppercase border tabular-nums transition-colors ${
                        active
                          ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32] font-medium'
                          : size.available
                          ? 'bg-[#F4F2EE] text-[#173D32] border-[#C5C1BA] hover:border-[#173D32]'
                          : 'bg-[#D7D4CB]/50 text-[#809288] border-[#D7D4CB] cursor-not-allowed'
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-[#567065]">
                Inventory counts & final sizing matrix editable in catalogue configuration.
              </p>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="pt-5 border-t border-[#D7D4CB] space-y-3">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center rounded-[18px] overflow-hidden border border-[#C5C1BA] bg-[#F4F2EE] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#D7D4CB] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm tabular-nums font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#D7D4CB] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addItem(product, selectedSize, quantity)}
                  className="flex-1 h-12 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
                >
                  Add to Bag
                </button>
              </div>

              {/* Shop The Pair Option */}
              {product.category === 'shirt' && (
                <div className="p-4 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg tracking-[0.1em]">
                        SHOP THE PAIR
                      </p>
                      <p className="text-xs text-[#567065]">
                        Combine {product.name} with our High-Rise Pleated Trouser.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPairPicker((v) => !v)}
                      className="text-xs tracking-[0.16em] uppercase text-[#A5634B] font-medium whitespace-nowrap"
                    >
                      {showPairPicker ? 'Hide' : 'Configure Pair'}
                    </button>
                  </div>

                  {showPairPicker && (
                    <div className="pt-3 border-t border-[#D7D4CB] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#567065]">Select Trouser</span>
                        <span className="font-medium">{trouser.name}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {TROUSER_PRODUCTS.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedTrouserId(t.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[18px] text-xs border cursor-pointer ${
                              trouser.id === t.id
                                ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                                : 'bg-[#EAE6DD] text-[#173D32] border-[#C5C1BA]'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 border border-black/20"
                              style={{ backgroundColor: t.colourHex }}
                              aria-hidden="true"
                            />
                            <span>{t.colourName}</span>
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#567065]">Trouser Waist Size</span>
                        <span className="tabular-nums font-medium">{trouserPairSize}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {trouser.sizes.map((ts) => (
                          <button
                            key={ts.label}
                            type="button"
                            onClick={() => setTrouserPairSize(ts.label)}
                            className={`px-3 py-1.5 rounded-[18px] text-xs border tabular-nums cursor-pointer ${
                              trouserPairSize === ts.label
                                ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                                : 'bg-[#EAE6DD] text-[#173D32] border-[#C5C1BA]'
                            }`}
                          >
                            {ts.label}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addPair(product, selectedSize, trouser, trouserPairSize, quantity)
                        }
                        className="w-full py-3 rounded-[18px] bg-[#A5634B] text-[#FEFEFE] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#7C4A38] transition-colors"
                      >
                        Add Complete Pair to Bag
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Product Details Table */}
            <div className="pt-6 border-t border-[#D7D4CB]">
              <h2 className="font-display text-xl tracking-[0.12em] mb-4">
                PRODUCT DETAILS
              </h2>
              <dl className="divide-y divide-[#D7D4CB] text-sm">
                {product.details.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#567065]">{spec.label}</dt>
                    <dd className={spec.isPlaceholder ? 'text-[#809288] text-xs' : 'text-[#173D32]'}>
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Shipping & Returns Info */}
            <div className="pt-6 border-t border-[#D7D4CB] space-y-2">
              <h2 className="font-display text-xl tracking-[0.12em]">
                SHIPPING & RETURNS
              </h2>
              <p className="text-xs text-[#567065] leading-relaxed">
                Dispatch schedules, courier timelines, and exchange terms across India will be published upon final collection launch.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'policy', topic: 'shipping' })}
                className="text-xs tracking-[0.16em] uppercase text-[#173D32] border-b border-[#173D32] pb-0.5 hover:text-[#A5634B] hover:border-[#A5634B]"
              >
                Read Shipping Policy
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-16 border-t border-[#D7D4CB]">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#A5634B] mb-2">
                OTHER COLOURWAYS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl tracking-[0.06em]">
                RELATED PRODUCTS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: product.category === 'trouser' ? 'trousers' : 'shirts' })}
              className="text-xs tracking-[0.18em] uppercase border-b border-[#173D32] pb-1 cursor-pointer"
            >
              {product.category === 'trouser' ? 'All Trousers' : 'All Six Shirts'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={(s) => onNavigate({ page: 'product', slug: s })}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1B16]/70"
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
        >
          <div className="w-full max-w-xl rounded-[18px] bg-[#EAE6DD] text-[#173D32] border border-[#D7D4CB] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#D7D4CB]">
              <h2 className="font-display text-2xl tracking-[0.1em]">
                {product.category === 'trouser' ? 'TROUSER SIZE GUIDE' : 'SHIRT SIZE GUIDE'}
              </h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close Size Guide"
                className="p-2 text-[#173D32]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-xs text-[#567065] leading-relaxed">{sizeGuide.note}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-[#173D32]">
                    {sizeGuide.columns.map((col) => (
                      <th key={col} className="py-2.5 pr-4 font-medium uppercase tracking-[0.14em]">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D7D4CB]">
                  {sizeGuide.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i} className="py-2.5 pr-4 text-[#252729]">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
