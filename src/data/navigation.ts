
export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationItem[] = [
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
];

export const footerNavigation: NavigationItem[] = [
  ...mainNavigation,
  {
    label: "Contact",
    href: "/contact",
  },
];

export const primaryCTA = {
  label: "Get a Quote",
  href: "/contact",
} as const;
