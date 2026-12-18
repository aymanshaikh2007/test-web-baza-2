import React, { useState } from 'react';
import { CAMPAIGN_ASSETS } from '../data/products';
import { useCart } from '../context/CartContext';
import { PacificBazaMark } from '../components/BazaVeroLogo';
import { AppRoute } from '../components/MegaMenu';
import { validateEmailAddress } from '../utils/catalogue';

export function AboutPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <main className="pt-28 bg-[#EAE6DD] text-[#173D32]">
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-[#D7D4CB]">
        <div className="lg:col-span-6 space-y-6">
          <PacificBazaMark color="#173D32" className="w-9 h-11" />
          <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B]">
            ESTABLISHED 2026 · INDIA
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.95]">
            A DIFFERENT WAY TO SHOW UP.
          </h1>
          <p className="text-base sm:text-lg text-[#252729] leading-relaxed">
            Baza Vero represents the moment a man switches from getting ready to being ready.
          </p>
          <p className="text-sm sm:text-base text-[#567065] leading-relaxed">
            Taking its name from the Pacific Baza bird, the brand embodies calm composure, alertness, and quiet capability. Rather than leaning on borrowed nostalgia, Baza Vero is built around readiness: loose-fit formal shirts and high-rise pleated trousers designed to work together across the day.
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
              className="px-7 py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
            >
              Explore Release 01
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[3/4] rounded-[18px] overflow-hidden bg-[#D7D4CB]">
            <img
              src={CAMPAIGN_ASSETS.brandIntro}
              alt="Baza Vero brand philosophy portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#0F2820] text-[#EAE6DD] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEB2A3] mb-3">01 · READINESS</p>
            <h2 className="font-display text-3xl tracking-[0.06em]">MAN MODE ON</h2>
            <p className="mt-3 text-sm text-[#D7D4CB] leading-relaxed">
              Clothing designed to remove hesitation between morning preparation and decisive action.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEB2A3] mb-3">02 · PROPORTION</p>
            <h2 className="font-display text-3xl tracking-[0.06em]">THE PAIR SYSTEM</h2>
            <p className="mt-3 text-sm text-[#D7D4CB] leading-relaxed">
              Six formal shirt colourways calibrated directly against our high-rise double-pleated trouser.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEB2A3] mb-3">03 · RESTRAINT</p>
            <h2 className="font-display text-3xl tracking-[0.06em]">QUIET AUTHORITY</h2>
            <p className="mt-3 text-sm text-[#D7D4CB] leading-relaxed">
              Warm Bone neutrals and deep Forest greens without visual clutter or loud ornamentation.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Sizing & Catalogue Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmailAddress(email) || !message.trim()) {
      setError('Provide your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <main className="pt-28 pb-24 bg-[#EAE6DD] text-[#173D32]">
      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B]">CLIENT SERVICES</p>
          <h1 className="font-display text-5xl sm:text-6xl tracking-[0.05em] leading-[0.95]">
            CONTACT BAZA VERO
          </h1>
          <p className="text-sm text-[#567065] leading-relaxed">
            For catalogue updates, fit inquiries, or private appointments in India, write to our studio team.
          </p>
          <div className="pt-6 border-t border-[#D7D4CB] space-y-3 text-sm">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#567065]">Studio Email</p>
              <p className="mt-1">concierge@bazavero.in</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#567065]">Region</p>
              <p className="mt-1">India · ESTD 2026</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] p-6 sm:p-10">
          {sent ? (
            <div className="py-10 space-y-4">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A5634B]">MESSAGE RECEIVED</p>
              <h2 className="font-display text-3xl tracking-[0.06em]">THANK YOU, {name.toUpperCase()}.</h2>
              <p className="text-sm text-[#252729]">
                Your inquiry regarding {subject} has been recorded. Our team will respond at {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                }}
                className="text-xs tracking-[0.18em] uppercase border-b border-[#173D32] pb-0.5"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="cnt-name" className="block text-xs tracking-[0.18em] uppercase text-[#567065] mb-1.5">
                  Name
                </label>
                <input
                  id="cnt-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-4 rounded-[18px] bg-[#EAE6DD] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                />
              </div>

              <div>
                <label htmlFor="cnt-email" className="block text-xs tracking-[0.18em] uppercase text-[#567065] mb-1.5">
                  Email
                </label>
                <input
                  id="cnt-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-[18px] bg-[#EAE6DD] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                />
              </div>

              <div>
                <label htmlFor="cnt-subject" className="block text-xs tracking-[0.18em] uppercase text-[#567065] mb-1.5">
                  Topic
                </label>
                <select
                  id="cnt-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-4 rounded-[18px] bg-[#EAE6DD] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                >
                  <option value="Sizing & Catalogue Inquiry">Sizing & Catalogue Inquiry</option>
                  <option value="The Pair Release Inquiry">The Pair Release Inquiry</option>
                  <option value="Shipping & Exchanges">Shipping & Exchanges</option>
                  <option value="Press & Partnerships">Press & Partnerships</option>
                </select>
              </div>

              <div>
                <label htmlFor="cnt-message" className="block text-xs tracking-[0.18em] uppercase text-[#567065] mb-1.5">
                  Message
                </label>
                <textarea
                  id="cnt-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-4 rounded-[18px] bg-[#EAE6DD] border border-[#C5C1BA] text-sm focus:outline-none focus:border-[#173D32]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#7C4A38]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="px-8 py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export function AccountPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const { orders, summary, openCart } = useCart();

  return (
    <main className="pt-28 pb-24 bg-[#EAE6DD] text-[#173D32]">
      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 py-12 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D7D4CB]">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-2">
              CLIENT PROFILE
            </p>
            <h1 className="font-display text-5xl tracking-[0.06em]">ACCOUNT</h1>
          </div>
          <button
            type="button"
            onClick={openCart}
            className="px-6 py-3 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.2em] uppercase whitespace-nowrap"
          >
            Open Bag ({summary.totalItems})
          </button>
        </div>

        <div>
          <h2 className="font-display text-2xl tracking-[0.1em] mb-4">
            LOGGED REQUESTS & ORDERS
          </h2>
          {orders.length === 0 ? (
            <div className="p-8 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] space-y-4">
              <p className="text-sm text-[#567065]">
                No garment orders or release requests have been recorded on this device yet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
                className="text-xs tracking-[0.18em] uppercase border-b border-[#173D32] pb-0.5"
              >
                Explore Release 01 →
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7D4CB] pb-3">
                    <span className="font-display text-xl tracking-[0.1em] tabular-nums">
                      {order.id}
                    </span>
                    <span className="text-xs text-[#A5634B]">{order.status}</span>
                  </div>
                  <p className="text-xs text-[#567065]">
                    {order.customerName} · {order.city} ·{' '}
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </p>
                  <ul className="text-sm space-y-1">
                    {order.items.map((item) => (
                      <li key={item.key} className="tabular-nums">
                        {item.quantity} × {item.name} (Size {item.size})
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

const POLICY_COPY: Record<
  'shipping' | 'returns' | 'privacy' | 'terms',
  { title: string; subtitle: string; body: string[] }
> = {
  shipping: {
    title: 'SHIPPING INFORMATION',
    subtitle: 'India Dispatch Framework',
    body: [
      'Official shipping timelines, courier partners, and dispatch terms across India will be published here prior to commercial release.',
      'No delivery guarantees or promotional shipping claims are made until final fulfilment schedules are confirmed.',
    ],
  },
  returns: {
    title: 'RETURNS AND EXCHANGES',
    subtitle: 'Garment Inspection & Fit Exchanges',
    body: [
      'Size exchange windows and return eligibility requirements will be confirmed upon final catalogue launch.',
      'All garments returned for exchange must remain unworn with original Baza Vero tags attached.',
    ],
  },
  privacy: {
    title: 'PRIVACY POLICY',
    subtitle: 'Client Information Stewardship',
    body: [
      'Baza Vero respects client privacy. Information submitted for collection updates or garment release requests is used solely to communicate regarding Baza Vero releases and orders.',
    ],
  },
  terms: {
    title: 'TERMS AND CONDITIONS',
    subtitle: 'Baza Vero India · ESTD 2026',
    body: [
      'Product specifications, pricing, and availability shown during pre-release preview are subject to final catalogue confirmation.',
      'All Baza Vero brand marks, Pacific Baza emblem artwork, and typography remain the intellectual property of Baza Vero.',
    ],
  },
};

export function PolicyPage({
  topic,
  onNavigate,
}: {
  topic: 'shipping' | 'returns' | 'privacy' | 'terms';
  onNavigate: (route: AppRoute) => void;
}) {
  const data = POLICY_COPY[topic];
  return (
    <main className="pt-28 pb-24 bg-[#EAE6DD] text-[#173D32]">
      <div className="max-w-[820px] mx-auto px-6 sm:px-10 py-12 space-y-6">
        <p className="text-xs tracking-[0.24em] uppercase text-[#A5634B]">{data.subtitle}</p>
        <h1 className="font-display text-5xl tracking-[0.06em]">{data.title}</h1>
        <div className="pt-4 border-t border-[#D7D4CB] space-y-4 text-base text-[#252729] leading-relaxed">
          {data.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="pt-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="text-xs tracking-[0.2em] uppercase border-b border-[#173D32] pb-1"
          >
            Return Home
          </button>
        </div>
      </div>
    </main>
  );
}
