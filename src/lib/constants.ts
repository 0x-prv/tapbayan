
/**
 * TAPBAYAN — Shared Constants
 *
 * Centralized brand information, navigation,
 * product details, and contact configuration.
 *
 * Keep this file free of private API keys.
 */

export const SITE_CONFIG = {
  name: "Tapbayan",
  tagline: "One Tap. Smarter Connections.",
  description:
    "Customizable smart NFC displays that help businesses connect physical spaces to digital experiences.",
  locale: "en_PH",
  country: "Philippines",
} as const;

export const MAIN_NAVIGATION = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/products",
  },
  {
    label: "Solutions",
    href: "/solutions",
  },
  {
    label: "How It Works",
    href: "/how-it-works",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
] as const;

export const PRODUCT_CONFIG = {
  name: "Tapbayan Smart NFC Display",
  category: "Smart NFC Tabletop Display",
  material: "Acrylic display with wooden base",
  orientation: "Portrait",
  approximateSize: "5 × 7 inches",
  technology: "Near Field Communication (NFC)",
  status: "Concept / Prototype",
} as const;

export const NFC_DESTINATIONS = [
  {
    id: "reviews",
    label: "Google Reviews",
    description:
      "Direct customers to your business review page.",
  },
  {
    id: "menu",
    label: "Digital Menu",
    description:
      "Provide convenient access to your online menu.",
  },
  {
    id: "booking",
    label: "Bookings",
    description:
      "Connect guests to your reservation page.",
  },
  {
    id: "social",
    label: "Social Media",
    description:
      "Help customers discover your social profiles.",
  },
  {
    id: "website",
    label: "Business Website",
    description:
      "Open your business website with a compatible device.",
  },
] as const;

export const TARGET_INDUSTRIES = [
  "Hotels & Staycations",
  "Cafes & Restaurants",
  "Salons & Spas",
  "Retail & Local Businesses",
] as const;

export const CONTACT_CONFIG = {
  inquiryPath: "/contact",
  facebookUrl: null,
  instagramUrl: null,
  publicEmail: null,
  publicPhone: null,
} as const;
