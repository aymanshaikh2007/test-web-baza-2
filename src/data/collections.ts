export interface CollectionInfo {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  productIds: string[];
}

export interface SphereScene {
  index: string;
  title: string;
  environment: string;
  caption: string;
  image: string;
  alt: string;
}

export interface DetailHighlight {
  id: string;
  index: string;
  title: string;
  garment: 'Shirt' | 'Trouser' | 'The Pair';
  summary: string;
  specNote: string;
  anchorY: number;
  anchorX: number;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'release-01-shirts',
    slug: 'shirts',
    title: 'THE SIX SHIRTS',
    subtitle: 'Modern Loose-Fit Formal Shirts',
    description:
      'Six measured colourways engineered around a composed shoulder line, crisp collar stance, and fluid ease.',
    productIds: [
      'bv-shirt-pine',
      'bv-shirt-camel',
      'bv-shirt-aubergine',
      'bv-shirt-dusk',
      'bv-shirt-taupe',
      'bv-shirt-rosewood',
    ],
  },
  {
    id: 'release-01-trousers',
    slug: 'trousers',
    title: 'THE TROUSERS',
    subtitle: 'High-Rise Pleated Formal Trousers',
    description:
      'Designed to sit at the natural waist and balance the relaxed volume of every Baza Vero shirt.',
    productIds: ['bv-trouser-pleated', 'bv-trouser-grey', 'bv-trouser-cream', 'bv-trouser-wood'],
  },
  {
    id: 'release-01-pair',
    slug: 'the-pair',
    title: 'THE PAIR',
    subtitle: 'Coordinated Shirt & Trouser System',
    description:
      'The Shirt. The Trouser. The Pair. Built as a single unified proportion across work, city, and evening.',
    productIds: [
      'bv-shirt-pine',
      'bv-shirt-camel',
      'bv-shirt-aubergine',
      'bv-shirt-dusk',
      'bv-shirt-taupe',
      'bv-shirt-rosewood',
      'bv-trouser-pleated',
      'bv-trouser-grey',
      'bv-trouser-cream',
      'bv-trouser-wood',
    ],
  },
];

export const SPHERE_SCENES: SphereScene[] = [
  {
    index: '01',
    title: 'AT WORK',
    environment: 'Professional Office Environment',
    caption:
      'Sharp collar geometry and structured pleats hold their line through long hours and composed decision-making.',
    image: '/src/assets/images/sphere_at_work_1796512841685.jpg',
    alt: 'South Asian man seated calmly at a modern timber and stone office desk in Baza Vero formalwear',
  },
  {
    index: '02',
    title: 'OUT IN THE CITY',
    environment: 'Modern Urban Setting',
    caption:
      'Breathable ease in the chest and high-rise proportion move cleanly across city transit and meetings.',
    image: '/src/assets/images/sphere_city_1796512841762.jpg',
    alt: 'Indian man standing beside travertine stone and dark forest metal architecture in formal shirt and pleated trousers',
  },
  {
    index: '03',
    title: 'AFTER HOURS',
    environment: 'Understated Evening Setting',
    caption:
      'The same coordinated pair transitions into quiet evening spaces without changing attire or composure.',
    image: '/src/assets/images/sphere_after_hours_1796512841334.jpg',
    alt: 'Indian man in calm evening architectural lounge wearing loose-fit formal shirt and pleated trousers',
  },
];

export const DETAIL_HIGHLIGHTS: DetailHighlight[] = [
  {
    id: 'silhouette',
    index: '01',
    title: 'SHIRT SILHOUETTE',
    garment: 'Shirt',
    summary:
      'Measured loose-fit volume through the chest and torso that drapes cleanly without pulling or excess billowing.',
    specNote: 'Exact garment grading sheet pending final studio confirmation.',
    anchorX: 50,
    anchorY: 36,
  },
  {
    id: 'collar',
    index: '02',
    title: 'COLLAR',
    garment: 'Shirt',
    summary:
      'Balanced spread collar cut to stand upright whether buttoned at the neck or worn open by one button.',
    specNote: 'Interlining stiffness rating pending final production spec.',
    anchorX: 50,
    anchorY: 16,
  },
  {
    id: 'cuffs',
    index: '03',
    title: 'CUFFS',
    garment: 'Shirt',
    summary:
      'Clean single-button angled cuffs engineered to frame the wrist cleanly and fold with quiet precision.',
    specNote: 'Cuff width and button stance pending final spec.',
    anchorX: 20,
    anchorY: 50,
  },
  {
    id: 'buttons',
    index: '04',
    title: 'BUTTONS',
    garment: 'Shirt',
    summary:
      'Tonal matte buttons spaced evenly down a clean front placket for uninterrupted vertical alignment.',
    specNote: 'Button material composition pending final trim confirmation.',
    anchorX: 50,
    anchorY: 28,
  },
  {
    id: 'pleats',
    index: '05',
    title: 'TROUSER PLEATS',
    garment: 'Trouser',
    summary:
      'Forward-facing trouser pleats that release controlled fullness across the hip and thigh while keeping a crisp front crease.',
    specNote: 'Pleat depth specifications pending final confirmation.',
    anchorX: 43,
    anchorY: 64,
  },
  {
    id: 'waistline',
    index: '06',
    title: 'WAISTLINE',
    garment: 'Trouser',
    summary:
      'Extended high-rise waistband positioned to meet the shirt cleanly and lengthen the lower proportion.',
    specNote: 'Waistband closure hardware pending final trim confirmation.',
    anchorX: 50,
    anchorY: 56,
  },
  {
    id: 'proportions',
    index: '07',
    title: 'OVERALL OUTFIT PROPORTIONS',
    garment: 'The Pair',
    summary:
      'Shirt hem length, shoulder slope, and high-rise trouser break calculated together as one coordinated silhouette.',
    specNote: 'Designed exclusively around The Shirt and The Trouser system.',
    anchorX: 58,
    anchorY: 78,
  },
];
