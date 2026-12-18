/**
 * Every photo used on the homepage, in one place.
 *
 * The photos are NOT included in this project yet. Export them from the Figma file
 * and save them into public/images/ using these exact file names.
 * See public/images/README.md for the full list and export steps.
 *
 * Until a file exists, the site shows public/images/placeholder.svg instead.
 */
export const images = {
  placeholder: "/images/placeholder.svg",

  hero: "/images/hero-sunrise-tea-plantations.jpg",

  categories: {
    beaches: "/images/cat-beaches.jpg",
    mountains: "/images/cat-mountains.jpg",
    heritage: "/images/cat-heritage.jpg",
    wildlife: "/images/cat-wildlife.jpg",
    adventure: "/images/cat-adventure.jpg",
    entertainment: "/images/cat-entertainment.jpg",
  },

  destinations: {
    ella: "/images/dest-ella.jpg",
    sigiriya: "/images/dest-sigiriya.jpg",
    mirissa: "/images/dest-mirissa.jpg",
    "nuwara-eliya": "/images/dest-nuwara-eliya.jpg",
  },

  /** Same order as content/*.json -> experiences.items */
  experiences: [
    "/images/exp-rafting.jpg",
    "/images/exp-leopard.jpg",
    "/images/exp-kandyan-dance.jpg",
    "/images/exp-family-lagoon.jpg",
  ],

  /** Same order as content/*.json -> gallery.items */
  gallery: [
    "/images/gallery-galle-fort.jpg",
    "/images/gallery-train.jpg",
    "/images/gallery-mirissa.jpg",
    // Not present in the Figma export (empty frame 4:243). Add a photo here.
    "/images/gallery-tea-leaves.jpg",
  ],

  about: "/images/about-eco-pavilion.jpg",
} as const;
