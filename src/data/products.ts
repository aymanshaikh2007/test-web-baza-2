export type GarmentCategory = 'shirt' | 'trouser';

export interface SizeEntry {
  label: string;
  /** Set stock to a number once inventory is finalized, or null while pending confirmation */
  stock: number | null;
  /** Whether the size is selectable for pre-order / bag placement */
  available: boolean;
}

export interface ProductSpecItem {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface WardrobeImageSet {
  front: string;
  back: string;
  side: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: GarmentCategory;
  colourName: string;
  colourHex: string;
  colourSecondaryHex: string;
  /** Editable price in INR. Keep null until final catalogue pricing is confirmed. */
  priceInr: number | null;
  pricePlaceholderLabel: string;
  shortDescription: string;
  editorialNote: string;
  /** Editable fabric composition. Keep null until mill specifications are confirmed. */
  fabricComposition: string | null;
  careNote: string;
  sizes: SizeEntry[];
  details: ProductSpecItem[];
  pairCompatibleWith: string[];
  studioPreviewNote: string;
  realProductImages: string[];
  wardrobeImages?: WardrobeImageSet;
}

export interface CampaignAssetPaths {
  hero: string;
  brandIntro: string;
  editorialDirection: string;
  spheres: {
    work: string;
    city: string;
    afterHours: string;
  };
}

export const CAMPAIGN_ASSETS: CampaignAssetPaths = {
  hero: '/src/assets/images/hero_man_mode_on_1796512839433.jpg',
  brandIntro: '/src/assets/images/editorial_switch_on_1796512839381.jpg',
  editorialDirection: '/src/assets/images/campaign_man_direction_1796512839606.jpg',
  spheres: {
    work: '/src/assets/images/sphere_at_work_1796512841685.jpg',
    city: '/src/assets/images/sphere_city_1796512841762.jpg',
    afterHours: '/src/assets/images/sphere_after_hours_1796512841334.jpg',
  },
};

export const DEFAULT_SHIRT_SIZES: SizeEntry[] = [
  { label: 'S', stock: null, available: true },
  { label: 'M', stock: null, available: true },
  { label: 'L', stock: null, available: true },
  { label: 'XL', stock: null, available: true },
];

export const DEFAULT_TROUSER_SIZES: SizeEntry[] = [
  { label: '28', stock: null, available: true },
  { label: '30', stock: null, available: true },
  { label: '32', stock: null, available: true },
  { label: '34', stock: null, available: true },
  { label: '36', stock: null, available: true },
];

const ALL_TROUSER_IDS = ['bv-trouser-pleated', 'bv-trouser-grey', 'bv-trouser-cream', 'bv-trouser-wood'];

export const SHIRT_PRODUCTS: Product[] = [
  {
    id: 'bv-shirt-pine',
    slug: 'the-pine',
    name: 'THE PINE',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Deep Forest Pine',
    colourHex: '#173D32',
    colourSecondaryHex: '#0F2820',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Cut in a measured loose-fit formal silhouette with structured collar geometry and clean single-needle lines.',
    editorialNote:
      'Anchored in Baza Vero’s core forest tone. Designed to move straight into high-rise pleated trousers without excess bulk.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-pine/front.png',
      back: '/assets/products/the-pine/back.png',
      side: '/assets/products/the-pine/side.png',
    },
    realProductImages: [
      '/assets/products/the-pine/front.png',
      '/assets/products/the-pine/back.png',
      '/assets/products/the-pine/side.png',
    ],
  },
  {
    id: 'bv-shirt-camel',
    slug: 'the-camel',
    name: 'THE CAMEL',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Warm Architectural Camel',
    colourHex: '#B69472',
    colourSecondaryHex: '#937355',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'An understated warm neutral formal shirt engineered for daylight balance and effortless pairing with deep trousers.',
    editorialNote:
      'Brings warmth against bone plaster and deep forest tones while maintaining sharp collar structure from morning to evening.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-camel/front.png',
      back: '/assets/products/the-camel/back.png',
      side: '/assets/products/the-camel/side.png',
    },
    realProductImages: [
      '/assets/products/the-camel/front.png',
      '/assets/products/the-camel/back.png',
      '/assets/products/the-camel/side.png',
    ],
  },
  {
    id: 'bv-shirt-aubergine',
    slug: 'the-aubergine',
    name: 'THE AUBERGINE',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Muted Aubergine',
    colourHex: '#462C38',
    colourSecondaryHex: '#311E27',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'A dark, disciplined aubergine tone offering quiet evening depth while staying grounded enough for daytime work.',
    editorialNote:
      'Formulated to read restrained under office daylight and rich after hours without visual noise.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-aubergine/front.png',
      back: '/assets/products/the-aubergine/back.png',
      side: '/assets/products/the-aubergine/side.png',
    },
    realProductImages: [
      '/assets/products/the-aubergine/front.png',
      '/assets/products/the-aubergine/back.png',
      '/assets/products/the-aubergine/side.png',
    ],
  },
  {
    id: 'bv-shirt-dusk',
    slug: 'the-dusk',
    name: 'THE DUSK',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Charcoal Dusk',
    colourHex: '#343A40',
    colourSecondaryHex: '#252729',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'A composed slate-charcoal formal shirt balancing generous chest ease with crisp shoulder framing.',
    editorialNote:
      'Built for rapid transitions between meetings, city movement, and late-day engagements.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-dusk/front.png',
      back: '/assets/products/the-dusk/back.png',
      side: '/assets/products/the-dusk/side.png',
    },
    realProductImages: [
      '/assets/products/the-dusk/front.png',
      '/assets/products/the-dusk/back.png',
      '/assets/products/the-dusk/side.png',
    ],
  },
  {
    id: 'bv-shirt-taupe',
    slug: 'the-taupe',
    name: 'THE TAUPE',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Mineral Taupe',
    colourHex: '#8E887E',
    colourSecondaryHex: '#6F6A62',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'A stone-derived taupe shirt designed to sit cleanly between bone light and charcoal grey.',
    editorialNote:
      'Minimal contrast, clean button alignment, and considered sleeve volume that drapes evenly.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-taupe/front.png',
      back: '/assets/products/the-taupe/back.png',
      side: '/assets/products/the-taupe/side.png',
    },
    realProductImages: [
      '/assets/products/the-taupe/front.png',
      '/assets/products/the-taupe/back.png',
      '/assets/products/the-taupe/side.png',
    ],
  },
  {
    id: 'bv-shirt-rosewood',
    slug: 'the-rosewood',
    name: 'THE ROSEWOOD',
    subtitle: 'Modern Loose-Fit Formal Shirt',
    category: 'shirt',
    colourName: 'Terracotta Rosewood',
    colourHex: '#8E5341',
    colourSecondaryHex: '#7C4A38',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Grounded earth-clay rosewood crafted for calm presence and tonal depth beside bone and deep forest trousers.',
    editorialNote:
      'Draws directly from Baza Vero’s clay accent spectrum without losing formal restraint.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_SHIRT_SIZES,
    details: [
      { label: 'Fit', value: 'Modern Loose-Fit Formal' },
      { label: 'Collar', value: 'Structured Spread Collar' },
      { label: 'Cuffs', value: 'Single-Button Angled Cuff' },
      { label: 'Placket', value: 'Clean Front Placket' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: ALL_TROUSER_IDS,
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-rosewood/front.png',
      back: '/assets/products/the-rosewood/back.png',
      side: '/assets/products/the-rosewood/side.png',
    },
    realProductImages: [
      '/assets/products/the-rosewood/front.png',
      '/assets/products/the-rosewood/back.png',
      '/assets/products/the-rosewood/side.png',
    ],
  },
];

export const TROUSER_PRODUCTS: Product[] = [
  {
    id: 'bv-trouser-pleated',
    slug: 'high-rise-pleated-trouser',
    name: 'CHARCOAL',
    subtitle: 'High-Rise Pleated Trouser',
    category: 'trouser',
    colourName: 'Forest Charcoal',
    colourHex: '#252729',
    colourSecondaryHex: '#0F2820',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Engineered with a composed high-rise waistline and double front pleats to anchor every Baza Vero shirt.',
    editorialNote:
      'Proportioned specifically to pair with all six Baza Vero loose-fit formal shirts, creating an unbroken vertical line.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_TROUSER_SIZES,
    details: [
      { label: 'Rise', value: 'High-Rise Tailored Waistline' },
      { label: 'Front', value: 'Double Pleated Front' },
      { label: 'Leg', value: 'Relaxed Tapered Drape' },
      { label: 'Compatibility', value: 'Matched for all 6 Shirt Colourways' },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: SHIRT_PRODUCTS.map((s) => s.id),
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/high-rise-pleated-trouser/front.png',
      back: '/assets/products/high-rise-pleated-trouser/back.png',
      side: '/assets/products/high-rise-pleated-trouser/side.png',
    },
    realProductImages: [
      '/assets/products/high-rise-pleated-trouser/front.png',
      '/assets/products/high-rise-pleated-trouser/back.png',
      '/assets/products/high-rise-pleated-trouser/side.png',
    ],
  },
  {
    id: 'bv-trouser-grey',
    slug: 'the-grey-trouser',
    name: 'ASHES',
    subtitle: 'Formal Trousers',
    category: 'trouser',
    colourName: 'Grey',
    colourHex: '#5A5856',
    colourSecondaryHex: '#3F3D3B',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Formal trousers in grey. Final product description pending confirmation.',
    editorialNote:
      'Designed as an essential neutral formal trouser companion for the Baza Vero shirt collection. Additional editorial notes pending confirmation.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_TROUSER_SIZES,
    details: [
      { label: 'Category', value: 'Formal Trousers' },
      { label: 'Colour', value: 'Grey' },
      { label: 'Fit & Pleats', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Sizing Matrix', value: 'Pending Final Confirmation', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: SHIRT_PRODUCTS.map((s) => s.id),
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-grey-trouser/front.png',
      back: '/assets/products/the-grey-trouser/back.png',
      side: '/assets/products/the-grey-trouser/side.png',
    },
    realProductImages: [
      '/assets/products/the-grey-trouser/front.png',
      '/assets/products/the-grey-trouser/back.png',
      '/assets/products/the-grey-trouser/side.png',
    ],
  },
  {
    id: 'bv-trouser-cream',
    slug: 'the-cream-trouser',
    name: 'CLAY',
    subtitle: 'Formal Trousers',
    category: 'trouser',
    colourName: 'Cream',
    colourHex: '#A8947C',
    colourSecondaryHex: '#877560',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Formal trousers in warm cream. Final product description pending confirmation.',
    editorialNote:
      'Designed as a light neutral formal trouser companion for the Baza Vero shirt collection. Additional editorial notes pending confirmation.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_TROUSER_SIZES,
    details: [
      { label: 'Category', value: 'Formal Trousers' },
      { label: 'Colour', value: 'Cream' },
      { label: 'Fit & Pleats', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Sizing Matrix', value: 'Pending Final Confirmation', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: SHIRT_PRODUCTS.map((s) => s.id),
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/products/the-cream-trouser/front.png',
      back: '/assets/products/the-cream-trouser/back.png',
      side: '/assets/products/the-cream-trouser/side.png',
    },
    realProductImages: [
      '/assets/products/the-cream-trouser/front.png',
      '/assets/products/the-cream-trouser/back.png',
      '/assets/products/the-cream-trouser/side.png',
    ],
  },
  {
    id: 'bv-trouser-wood',
    slug: 'wood',
    name: 'WOOD',
    subtitle: 'Formal Trousers',
    category: 'trouser',
    colourName: 'Wood',
    colourHex: '#634D40',
    colourSecondaryHex: '#4A3930',
    priceInr: null,
    pricePlaceholderLabel: 'Price Pending Confirmation',
    shortDescription:
      'Formal trousers in rich wood tone. Final product description pending confirmation.',
    editorialNote:
      'Designed as a grounded neutral formal trouser companion for the Baza Vero shirt collection. Additional editorial notes pending confirmation.',
    fabricComposition: null,
    careNote: 'Care instructions to be confirmed upon final garment tag release.',
    sizes: DEFAULT_TROUSER_SIZES,
    details: [
      { label: 'Category', value: 'Formal Trousers' },
      { label: 'Colour', value: 'Wood' },
      { label: 'Fit & Pleats', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Fabric', value: 'Pending Catalogue Specification', isPlaceholder: true },
      { label: 'Sizing Matrix', value: 'Pending Final Confirmation', isPlaceholder: true },
      { label: 'Origin', value: 'Designed in India' },
    ],
    pairCompatibleWith: SHIRT_PRODUCTS.map((s) => s.id),
    studioPreviewNote: 'Original studio garment photography',
    wardrobeImages: {
      front: '/assets/aistudio/Brown-front_b2b38cca.png',
      back: '/assets/aistudio/Brown-back_b7ef55c9.png',
      side: '/assets/aistudio/Brown-side_de92fc0f.png',
    },
    realProductImages: [
      '/assets/aistudio/Brown-front_b2b38cca.png',
      '/assets/aistudio/Brown-back_b7ef55c9.png',
      '/assets/aistudio/Brown-side_de92fc0f.png',
    ],
  },
];

export const ALL_PRODUCTS: Product[] = [...SHIRT_PRODUCTS, ...TROUSER_PRODUCTS];

export const SIZE_GUIDE_PLACEHOLDER = {
  shirt: {
    note: 'Measurements below are structural reference placeholders pending final production grading confirmation.',
    columns: ['Size', 'Chest (in)', 'Shoulder (in)', 'Length (in)', 'Sleeve (in)'],
    rows: [
      ['S', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['M', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['L', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['XL', 'TBD', 'TBD', 'TBD', 'TBD'],
    ],
  },
  trouser: {
    note: 'Measurements below are structural reference placeholders pending final production grading confirmation.',
    columns: ['Waist', 'Rise (in)', 'Hip (in)', 'Inseam (in)', 'Hem Opening (in)'],
    rows: [
      ['28', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['30', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['32', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['34', 'TBD', 'TBD', 'TBD', 'TBD'],
      ['36', 'TBD', 'TBD', 'TBD', 'TBD'],
    ],
  },
};
