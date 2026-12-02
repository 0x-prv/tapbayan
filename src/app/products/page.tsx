
import type { Metadata } from "next";
import Link from "next/link";

import { products } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { ProductDetails } from "@/components/products/product-details";
import { LocalizedContent } from "@/components/layout/localized-content";

export const metadata: Metadata = {
  title: "NFC Products",
  description:
    "Explore Tapbayan's premium NFC acrylic displays and customizable smart business solutions for reviews, menus, social profiles, and customer engagement.",
};

export default function ProductsPage() {
  const featuredProduct = products.find(
    (product) => product.featured
  );

  return (
    <LocalizedContent><>
      {/* Page hero */}
      <section
        aria-labelledby="products-heading"
        className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]"
      >
        <div className="container-custom relative page-hero-inner">
          <div className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="page-hero-breadcrumb flex items-center gap-3 text-xs text-[var(--muted)]"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[var(--gold)]"
              >
                Home
              </Link>

              <span aria-hidden="true">/</span>

              <span aria-current="page" className="text-[var(--gold)]">
                Products
              </span>
            </nav>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Tapbayan Products
            </p>

            <h1
              id="products-heading"
              className="page-hero-title text-[var(--foreground)]"
            >
              Smart products.
              <span className="heading-highlight text-gradient-gold">
                Meaningful connections.
              </span>
            </h1>

            <p className="page-hero-lede mt-7">
              Discover thoughtfully designed NFC solutions
              that make it easier for customers to connect
              with your business through a simple tap.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <span className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]">
                Custom Branding
              </span>

              <span className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]">
                NFC Technology
              </span>

              <span className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]">
                Premium Presentation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product collection */}
      <section
        aria-labelledby="collection-heading"
        className="section-padding bg-[var(--background-soft)]"
      >
        <div className="container-custom">
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                Our Collection
              </p>

              <h2
                id="collection-heading"
                className="section-heading text-[var(--foreground)]"
              >
                Explore Our
              <span className="heading-highlight text-gradient-gold">
                NFC Solutions
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
              Explore our product concept and contact us
              to discuss your business requirements.
            </p>
          </div>

          {products.length > 0 ? (
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center shadow-[var(--shadow-card)]">
              <p className="text-[var(--muted)]">
                Product information will be available soon.
              </p>
            </div>
          )}

          <p className="mt-8 text-xs leading-6 text-[var(--muted)]">
            Product images are concept visualizations.
            Specifications, customization, and availability
            are subject to confirmation.
          </p>
        </div>
      </section>

      {/* Featured product details */}
      {featuredProduct && (
        <ProductDetails product={featuredProduct} />
      )}

      {/* Closing CTA */}
      <section className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Your Brand, Your Experience
            </p>

            <h2 className="section-heading text-[var(--foreground)]">
              Let&apos;s create something
              <span className="heading-highlight text-gradient-gold">
                for your business.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              Have a specific design or customer experience
              in mind? Tell us about your business and
              let&apos;s discuss the possibilities.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-8 py-4 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
            >
              Get a Custom Quote
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </></LocalizedContent>
  );
}
