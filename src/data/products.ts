
import {
  TAPBAYAN_CARDS_URL,
  TAPBAYAN_PETS_URL,
} from "@/data/external-links";

export type ProductFeature = {
  title: string;
  description: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: ProductFeature[];
  useCases: string[];
  featured: boolean;
  availability: "inquiry" | "coming-soon";
  externalUrl?: string;
  status?: "live" | "coming-soon";
  image?: string;
};

export const products: Product[] = [
  {
    id: "nfc-acrylic-display",
    name: "NFC Acrylic Tabletop Display",
    category: "Smart Tabletop Solutions",
    tagline: "Turn every tap into a business opportunity.",
    description:
      "A premium, customizable acrylic tabletop NFC display concept designed to help customers access your digital menus, reviews, booking pages, social media profiles, and other business destinations with a simple tap.",
    image: "/images/products/tapbayan-product-showcase.png",
    features: [
      {
        title: "Custom Business Branding",
        description:
          "Personalize the display with your business name, logo, and visual identity.",
      },
      {
        title: "NFC Tap Experience",
        description:
          "Customers can tap with a compatible NFC-enabled smartphone to open your configured digital destination.",
      },
      {
        title: "Premium Tabletop Design",
        description:
          "A modern acrylic display concept with a wooden base, designed for counters, reception desks, and customer-facing tables.",
      },
      {
        title: "Flexible Digital Destinations",
        description:
          "Configure the NFC link for a review page, digital menu, social media profile, booking page, or business landing page.",
      },
    ],
    useCases: [
      "Hotels & Staycations",
      "Cafes & Restaurants",
      "Salons & Spas",
      "Retail Stores",
      "Reception Areas",
    ],
    featured: true,
    availability: "inquiry",
    status: "coming-soon",
  },
  {
    id: "nfc-digital-calling-card",
    name: "Tapbayan Cards",
    category: "Smart Business Cards",
    tagline: "Your professional profile, shared with one tap.",
    description:
      "A customizable NFC business card concept that opens your personalized digital landing page on a compatible smartphone. Share your professional identity, contact information, website, social media profiles, and business details without relying on traditional paper business cards.",
    image:
      "/images/products/tapbayan-nfc-digital-calling-card.png",
    features: [
      {
        title: "Personalized Digital Landing Page",
        description:
          "Present your name, profile photo, professional role, business information, and important links in one convenient digital profile.",
      },
      {
        title: "One-Tap Profile Access",
        description:
          "A compatible NFC-enabled smartphone can open your digital profile through a simple tap.",
      },
      {
        title: "Contact Sharing",
        description:
          "Make it easier for people to access your phone number, email address, and contact-saving options.",
      },
      {
        title: "Professional Online Presence",
        description:
          "Connect potential clients and business partners to your website, social media accounts, services, and business location.",
      },
    ],
    useCases: [
      "Business Owners",
      "Entrepreneurs",
      "Freelancers",
      "Real Estate Professionals",
      "Sales Professionals",
      "Networking Events",
    ],
    featured: false,
    availability: "inquiry",
    externalUrl: TAPBAYAN_CARDS_URL,
    status: "live",
  },
  {
    id: "nfc-pet-tag",
    name: "Tapbayan Pets",
    category: "NFC Pet Tags",
    tagline: "A simple tap to a public pet profile.",
    description:
      "An NFC pet tag that opens a public pet profile page on a compatible smartphone.",
    image: "/images/products/tapbayan-pets-placeholder.svg",
    features: [
      {
        title: "Public Pet Profile",
        description:
          "Share a public profile page with your pet's important information.",
      },
      {
        title: "One-Tap Access",
        description:
          "A compatible NFC-enabled smartphone can open the pet profile through a simple tap.",
      },
      {
        title: "Profile Link on the Tag",
        description:
          "Keep the profile link available from the NFC pet tag.",
      },
    ],
    useCases: [
      "Pet Owners",
      "Dogs & Cats",
      "Everyday Walks",
    ],
    featured: false,
    availability: "inquiry",
    externalUrl: TAPBAYAN_PETS_URL,
    status: "live",
  },
];

export function getProductById(
  id: string,
): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}
