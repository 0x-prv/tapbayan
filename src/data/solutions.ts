
export type BusinessSolution = {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  benefits: string[];
  destinations: string[];
  placement: string;
  image?: string;
};

export const solutions: BusinessSolution[] = [
  {
    id: "hotels-staycations",
    name: "Hotels & Staycations",
    category: "Hospitality",
    headline: "Make every guest interaction more meaningful.",
    description:
      "Give guests a convenient way to access your property information, review page, booking links, and social media through a branded NFC display.",
    image: "/images/solutions/tapbayan-hotel-staycation.png",
    benefits: [
      "Make guest reviews easier to access",
      "Share property information digitally",
      "Connect guests to booking and social pages",
      "Enhance your reception and guest experience",
    ],
    destinations: [
      "Google Reviews",
      "Booking Page",
      "Property Information",
      "Social Media",
    ],
    placement: "Reception desks, guest rooms, and check-in counters",
  },
  {
    id: "cafes-restaurants",
    name: "Cafes & Restaurants",
    category: "Food & Beverage",
    headline: "A smarter connection at every table.",
    description:
      "Help diners discover your menu, review page, promotions, or social profiles with a simple tap on a customized tabletop NFC display.",
    image: "/images/solutions/tapbayan-cafe-restaurant.png",
    benefits: [
      "Provide convenient access to digital menus",
      "Make review pages easy to find",
      "Share promotions and social profiles",
      "Create a modern tabletop experience",
    ],
    destinations: [
      "Digital Menu",
      "Google Reviews",
      "Promotions",
      "Social Media",
    ],
    placement: "Dining tables, cashier counters, and pickup areas",
  },
  {
    id: "salons-spas",
    name: "Salons & Spas",
    category: "Beauty & Wellness",
    headline: "Turn appointments into lasting connections.",
    description:
      "Make it easy for clients to explore your services, leave feedback, follow your social pages, or access your booking link.",
    image: "/images/solutions/tapbayan-salon-spa.png",
    benefits: [
      "Connect clients to appointment booking",
      "Make feedback and reviews more accessible",
      "Showcase services and social profiles",
      "Elevate your reception area",
    ],
    destinations: [
      "Booking Page",
      "Service Menu",
      "Google Reviews",
      "Social Media",
    ],
    placement: "Reception desks, styling stations, and checkout counters",
  },
  {
    id: "retail-local-shops",
    name: "Retail & Local Shops",
    category: "Retail",
    headline: "Keep customers connected beyond the store.",
    description:
      "Connect shoppers with your online store, product catalog, review page, or social media using a premium branded NFC display.",
    image: "/images/solutions/tapbayan-retail-local-shop.png",
    benefits: [
      "Share your online shop and product catalog",
      "Make customer reviews easier to access",
      "Connect shoppers to social channels",
      "Extend the in-store customer experience",
    ],
    destinations: [
      "Online Store",
      "Product Catalog",
      "Google Reviews",
      "Social Media",
    ],
    placement: "Checkout counters, product displays, and reception areas",
  },
];

export function getSolutionById(
  id: string,
): BusinessSolution | undefined {
  return solutions.find((solution) => solution.id === id);
}
