import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ALL_PRODUCTS } from '../data/products';
import { formatProductPrice, validateEmailAddress } from '../utils/catalogue';
import { AppRoute } from './MegaMenu';

interface CartDrawerProps {
  onNavigate: (route: AppRoute) => void;
}

export function CartDrawer({ onNavigate }: CartDrawerProps) {
  const {
    items,
    summary,
    isCartOpen,
    closeCart,
    incrementItem,
    decrementItem,
    removeItem,
    placeOrderInquiry,
  } = useCart();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [formError, setFormError] = useState('');

  const handleClose = () => {
    closeCart();
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedId(null);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmailAddress(email) || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setFormError('Complete all delivery and contact fields with a valid email address.');
      return;
    }
    setFormError('');
    const order = placeOrderInquiry({ name, email, phone, address, city, pincode });
    setConfirmedId(order.id);
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0A1B16]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-l-[18px] overflow-hidden bg-[#EAE6DD] text-[#173D32] h-full flex flex-col border-l border-[#D7D4CB]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#D7D4CB]">
              <div>
                <h2 className="font-display text-2xl tracking-[0.12em]">
                  {step === 'checkout'
                    ? 'CHECKOUT'
                    : step === 'confirmed'
                    ? 'CONFIRMATION'
                    : `SHOPPING BAG (${summary.totalItems})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Shopping Bag"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#173D32] hover:text-[#A5634B] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === 'confirmed' && confirmedId ? (
                <div className="space-y-5 py-6">
                  <p className="text-xs tracking-[0.22em] uppercase text-[#A5634B]">
                    REQUEST RECORDED · {confirmedId}
                  </p>
                  <h3 className="font-display text-3xl tracking-[0.06em]">
                    MAN MODE ON.
                  </h3>
                  <p className="text-sm text-[#252729] leading-relaxed">
                    Your garment selection has been logged for {name} ({city}). {summary.hasPendingPricing ? 'Final invoice and dispatch confirmation will follow once catalogue pricing is finalized.' : 'Dispatch details have been saved to your account.'}
                  </p>
                  <div className="pt-4 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        onNavigate({ page: 'account' });
                      }}
                      className="w-full py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.2em] uppercase font-medium"
                    >
                      View in Account
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full py-3.5 rounded-[18px] border border-[#173D32] text-[#173D32] text-xs tracking-[0.2em] uppercase"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-5">
                  <p className="font-display text-3xl tracking-[0.08em] text-[#173D32]">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="text-sm text-[#567065] max-w-xs mx-auto leading-relaxed">
                    Explore our six loose-fit formal shirt colourways or configure The Pair with the high-rise pleated trouser.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onNavigate({ page: 'collections', filter: 'all' });
                    }}
                    className="px-7 py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : step === 'bag' ? (
                <ul className="divide-y divide-[#D7D4CB]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      {(() => {
                        const prod = ALL_PRODUCTS.find((p) => p.id === item.productId);
                        const thumb = prod?.realProductImages[0];
                        return (
                          <div
                            className="relative w-16 h-20 shrink-0 rounded-[18px] border border-[#D7D4CB] flex items-end p-1 bg-[#F4F2EE] overflow-hidden"
                            style={!thumb ? { backgroundColor: item.colourHex } : undefined}
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-contain p-1"
                              />
                            )}
                            <span className="relative z-10 text-[9px] tracking-[0.14em] uppercase bg-[#EAE6DD] text-[#173D32] px-1 py-0.5">
                              {item.size}
                            </span>
                          </div>
                        );
                      })()}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-xl tracking-[0.08em] leading-none">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#567065] mt-1">
                              {item.colourName} · Size {item.size}
                            </p>
                            {item.pairGroupId && (
                              <p className="text-[11px] text-[#A5634B] mt-1 tracking-[0.12em] uppercase">
                                Coordinated Pair Piece
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name} size ${item.size}`}
                            className="p-1 text-[#809288] hover:text-[#7C4A38] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-4">
                          <div className="inline-flex items-center rounded-[18px] overflow-hidden border border-[#C5C1BA] bg-[#F4F2EE]">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.key)}
                              aria-label={`Decrease quantity for ${item.name} size ${item.size}`}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#D7D4CB] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs tabular-nums font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => incrementItem(item.key)}
                              aria-label={`Increase quantity for ${item.name} size ${item.size}`}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#D7D4CB] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-xs text-[#252729] tabular-nums text-right">
                            {formatProductPrice(
                              item.priceInr !== null ? item.priceInr * item.quantity : null,
                              'Pending Confirmation'
                            )}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <form id="bv-checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
                  <p className="text-xs text-[#567065] leading-relaxed pb-2 border-b border-[#D7D4CB]">
                    {summary.hasPendingPricing
                      ? 'Catalogue pricing is pending confirmation. Submit your delivery details to log a priority release request.'
                      : 'Complete your India delivery details to confirm your order.'}
                  </p>

                  <div>
                    <label htmlFor="chk-name" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="chk-email" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                        Email
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                        Phone
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-address" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                      Street Address
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="chk-city" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                        City
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-pin" className="block text-xs tracking-[0.16em] uppercase text-[#567065] mb-1.5">
                        PIN Code
                      </label>
                      <input
                        id="chk-pin"
                        type="text"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm tabular-nums focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-[#7C4A38]">
                      {formError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="p-6 border-t border-[#D7D4CB] bg-[#F4F2EE] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#567065]">Estimated Subtotal</span>
                  <span className="font-medium tabular-nums">
                    {summary.hasPendingPricing && !summary.hasConfirmedPricing
                      ? 'Pending Confirmation'
                      : formatProductPrice(summary.confirmedSubtotalInr)}
                  </span>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-4 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('bag')}
                      className="px-5 py-4 rounded-[18px] border border-[#173D32] text-[#173D32] text-xs tracking-[0.18em] uppercase"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="bv-checkout-form"
                      className="flex-1 py-4 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
                    >
                      Confirm Request
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
