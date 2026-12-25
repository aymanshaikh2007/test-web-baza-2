import React from 'react';
import { InteractiveWardrobe } from '../components/InteractiveWardrobe';
import { WardrobeTransitionCta } from '../components/WardrobeTransitionCta';
import { Hero } from '../components/Hero';
import { ShopByCollection } from '../components/ShopByCollection';
import { FeaturedCollection } from '../components/FeaturedCollection';
import { PairSection } from '../components/PairSection';
import {
  BrandStory,
  EditorialCampaign,
  ProductDetailHighlights,
} from '../components/EditorialSection';
import { Newsletter } from '../components/Newsletter';
import { FaqSection } from '../components/FaqSection';
import { AppRoute } from '../components/MegaMenu';

interface HomeProps {
  onNavigate: (route: AppRoute) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      {/* PAGE 1: WARDROBE SHOWROOM */}
      <InteractiveWardrobe onNavigate={onNavigate} />

      {/* TRANSITION CTA TO 04 · COORDINATED ARCHITECTURE */}
      <WardrobeTransitionCta />

      {/* PAGE 2: CINEMATIC HERO */}
      <Hero onNavigate={onNavigate} />

      {/* PAGE 4: SHOP BY COLLECTION */}
      <ShopByCollection onNavigate={onNavigate} />

      {/* PAGE 5: FEATURED PRODUCTS */}
      <FeaturedCollection onNavigate={onNavigate} />

      {/* REMAINING WEBSITE SECTIONS */}
      <PairSection onNavigate={onNavigate} />
      <EditorialCampaign />
      <ProductDetailHighlights />
      <BrandStory onNavigate={onNavigate} />
      <FaqSection />
      <Newsletter />
    </main>
  );
}
