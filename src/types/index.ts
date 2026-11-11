
/**
 * TAPBAYAN — Shared TypeScript Types
 *
 * Centralized types for reusable website data
 * and component interfaces.
 */

import type { InquiryData } from "@/lib/validation";

export type { InquiryData } from "@/lib/validation";

export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProductStatus =
  | "concept"
  | "prototype"
  | "available"
  | "unavailable";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  image?: string;
  category?: string;
  material?: string;
  dimensions?: string;
  status: ProductStatus;
  features: string[];
  applications?: string[];
};

export type Solution = {
  id: string;
  title: string;
  slug: string;
  description: string;
  industry: string;
  image?: string;
  benefits: string[];
  destinations?: string[];
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon?: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ContactInquiry = InquiryData;

export type InquiryApiResponse = {
  success: boolean;
  message?: string;
  error?: string;
};

export type ThemeMode = "light" | "dark" | "system";
