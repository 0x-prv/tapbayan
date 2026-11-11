
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { InquiryForm } from "@/components/contact/inquiry-form";
import { ContactDetails } from "@/components/contact/contact-details";

export const metadata: Metadata = {
  title: "Contact Tapbayan | Request a Custom NFC Solution",
  description:
    "Contact Tapbayan to discuss custom NFC acrylic displays, business branding, and smart customer engagement solutions.",
};

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-[var(--gold)]/5 blur-[100px]"
        />

        <div className="container-custom relative page-hero-inner">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-3 text-xs text-[var(--muted)]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--gold)]"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="text-[var(--gold)]"
            >
              Contact
            </span>
          </nav>

          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Contact Tapbayan
            </p>

            <h1 className="page-hero-title text-[var(--foreground)]">
              Let&apos;s create
              <span className="block text-gradient-gold">
                smarter connections.
              </span>
            </h1>

            <p className="page-hero-lede mt-7">
              Have an idea for your business? Tell us about
              your brand and discover how a customized Tapbayan
              NFC display could support your customer experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {[
                "Custom Branding",
                "NFC Solutions",
                "Business Inquiries",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="section-padding bg-[var(--background-soft)]">
        <div className="container-custom">
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            {/* LEFT: CONTACT DETAILS */}
            <div className="min-w-0">
              <ContactDetails />
            </div>

            {/* RIGHT: WORKING INQUIRY FORM */}
            <div
              id="inquiry-form"
              className="min-w-0 scroll-mt-28"
            >
              <Suspense
                fallback={
                  <div
                    role="status"
                    className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-8 text-sm text-[var(--muted)]"
                  >
                    Loading inquiry form...
                  </div>
                }
              >
                <InquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ADDITIONAL INFORMATION */}
      <section className="section-padding border-t border-[var(--border)] bg-[var(--background)]">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Before You Inquire
            </p>

            <h2 className="section-heading text-[var(--foreground)]">
              Have questions?
              <span className="block text-gradient-gold">
                We&apos;re here to discuss.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              Explore the information below to understand
              what Tapbayan offers and how our NFC display
              concept works.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Link
              href="/products"
              className="hover-lift rounded-card border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <span className="text-xs font-bold text-[var(--gold)]">
                01 / PRODUCTS
              </span>

              <h3 className="mt-5 text-xl font-semibold text-[var(--foreground)]">
                Explore NFC Products
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Learn about our customizable acrylic
                display concept.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]">
                View Products
                <span aria-hidden="true">→</span>
              </span>
            </Link>

            <Link
              href="/solutions"
              className="hover-lift rounded-card border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <span className="text-xs font-bold text-[var(--gold)]">
                02 / SOLUTIONS
              </span>

              <h3 className="mt-5 text-xl font-semibold text-[var(--foreground)]">
                Business Solutions
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Discover possible applications for
                your industry.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]">
                Explore Solutions
                <span aria-hidden="true">→</span>
              </span>
            </Link>

            <Link
              href="/how-it-works"
              className="hover-lift rounded-card border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <span className="text-xs font-bold text-[var(--gold)]">
                03 / TECHNOLOGY
              </span>

              <h3 className="mt-5 text-xl font-semibold text-[var(--foreground)]">
                How It Works
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Understand the NFC tap experience
                and device compatibility.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]">
                Learn More
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
