
import type { Metadata } from "next";

import { HeroSection } from "@/components/home/hero-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { ProductShowcase } from "@/components/home/product-showcase";
import { SolutionsPreview } from "@/components/home/solutions-preview";
import { HowItWorksPreview } from "@/components/home/how-it-works-preview";
import { CTASection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Smart NFC Solutions for Modern Businesses",
  description:
    "Discover premium Tapbayan NFC solutions that help businesses connect with customers, encourage reviews, and create smarter digital experiences.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <ProductShowcase />
      <SolutionsPreview />
      <HowItWorksPreview />
      <CTASection />
    </>
  );
}
