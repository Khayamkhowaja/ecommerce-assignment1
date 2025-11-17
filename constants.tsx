import type { Product } from './types';

const assets = {
  regalLilacHoodie: new URL(
    "./purple-background-hoodie-mockup-with-female-model-posing-with-hood-up-stylish-and-modern-look-0187 (1).jpg",
    import.meta.url
  ).href,
  violetGlowHoodie: new URL(
    "./purple-background-hoodie-mockup-with-female-model-posing-with-hood-up-stylish-and-modern-look-0187 (2) (1).jpg",
    import.meta.url
  ).href,
  softLightHoodie: new URL(
    './relaxed-hoodie-mockup-in-soft-light-0148 (1).jpg',
    import.meta.url
  ).href,
  retroRadioHoodie: new URL(
    './retro-vibe-hoodie-mockup-with-radio-in-pink-background-0125 (1).jpg',
    import.meta.url
  ).href,
  neonRetroHoodie: new URL(
    './retro-vibe-hoodie-mockup-with-radio-in-pink-background-0125 (1) (1).jpg',
    import.meta.url
  ).href,
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Regal Lilac Hoodie',
    price: 3299,
    imageUrl: assets.regalLilacHoodie,
    description:
      'Sculpted silhouette in royal lilac with a structured hood, ideal for luxe streetwear drops.',
  },
  {
    id: 2,
    name: 'Violet Glow Hoodie',
    price: 3399,
    imageUrl: assets.violetGlowHoodie,
    description:
      'Saturated violet fleece with minimalist branding and a high-neck hood for elevated comfort.',
  },
  {
    id: 3,
    name: 'Soft-Light Lounge Hoodie',
    price: 2899,
    imageUrl: assets.softLightHoodie,
    description:
      'Washed sandstone hoodie inspired by studio lighting—lightweight, relaxed, and endlessly layerable.',
  },
  {
    id: 4,
    name: 'Retro Radio Hoodie',
    price: 3199,
    imageUrl: assets.retroRadioHoodie,
    description:
      'Playful pastel piece that channels 80s radio energy with bold drawcords and generous front pocket.',
  },
  {
    id: 5,
    name: 'Neon Pulse Hoodie',
    price: 3299,
    imageUrl: assets.neonRetroHoodie,
    description:
      'Statement hoodie soaked in neon gradients with contrast cuffs—built for standout festival fits.',
  },
];

