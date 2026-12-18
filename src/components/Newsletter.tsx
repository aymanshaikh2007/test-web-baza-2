import React, { useState } from 'react';
import { validateEmailAddress } from '../utils/catalogue';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmailAddress(email)) {
      setError('Enter a valid email address to continue.');
      return;
    }
    setError('');
    setSubmittedEmail(email.trim());
    setEmail('');
  };

  return (
    <section className="w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-24 border-b border-[#D7D4CB]">
      <div className="max-w-[780px] mx-auto px-6 sm:px-10 text-center">
        <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
          08 · UPDATES
        </p>
        <h2 className="font-display text-4xl sm:text-5xl tracking-[0.06em] text-[#173D32]">
          STAY IN MODE.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#567065]">
          Be the first to know about new collections and brand updates.
        </p>

        {submittedEmail ? (
          <div
            role="status"
            className="mt-8 p-5 rounded-[18px] bg-[#F4F2EE] border border-[#173D32]/30 text-sm text-[#173D32]"
          >
            Recorded <span className="font-medium">{submittedEmail}</span> for Baza Vero collection updates.
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                className="flex-1 h-12 px-4 rounded-[18px] bg-[#F4F2EE] border border-[#C5C1BA] text-sm text-[#173D32] placeholder:text-[#809288] focus:outline-none focus:border-[#173D32]"
              />
              <button
                type="submit"
                className="h-12 px-7 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#0F2820] transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-2.5 text-xs text-[#7C4A38] text-left">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
